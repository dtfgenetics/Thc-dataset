import { describe, expect, it } from 'vitest'
import { partitionEvidenceUpload } from './evidence-upload'

const image = 'image/jpeg,image/png,image/webp'
const video = 'video/mp4,video/webm,video/quicktime'

describe('photo and video upload intake', () => {
  it('rejects unsupported dragged files without accepting any as evidence', () => {
    expect(partitionEvidenceUpload([{ type: 'text/plain' }], image)).toEqual({ accepted: [], rejected: 1 })
  })
  it('keeps supported files from a mixed batch in their original order', () => {
    const first = { type: 'image/png' }, second = { type: 'image/webp' }
    expect(partitionEvidenceUpload([first, { type: 'application/pdf' }, second], image))
      .toEqual({ accepted: [first, second], rejected: 1 })
  })
  it('enforces separate photo and video slots', () => {
    const movie = { type: 'video/quicktime' }
    expect(partitionEvidenceUpload([movie], image).accepted).toEqual([])
    expect(partitionEvidenceUpload([movie], video).accepted).toEqual([movie])
    expect(partitionEvidenceUpload([{ type: '' }], video).rejected).toBe(1)
  })
})

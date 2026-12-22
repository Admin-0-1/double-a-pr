'use client'

import { useEffect, useState } from 'react'
import { createTestimonialAction, updateTestimonialAction } from '@/app/admin/testimonials/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'
import formStyles from './TestimonialForm.module.css'

const MAX_AVATAR_BYTES = 5 * 1024 * 1024
const AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export default function TestimonialForm({ mode, testimonial = null }) {
  const isEdit = mode === 'edit'
  const action = isEdit ? updateTestimonialAction : createTestimonialAction
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')
  const [previewUrl, setPreviewUrl] = useState(testimonial?.avatar_url || '')

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) {
      setFileName('')
      setFileError('')
      setPreviewUrl(testimonial?.avatar_url || '')
      return
    }
    if (!AVATAR_TYPES.includes(file.type)) {
      setFileName('')
      setFileError('Upload a JPG, PNG, WebP or GIF image.')
      setPreviewUrl(testimonial?.avatar_url || '')
      event.target.value = ''
      return
    }
    if (file.size > MAX_AVATAR_BYTES) {
      setFileName('')
      setFileError('Avatar image must be 5 MB or smaller.')
      setPreviewUrl(testimonial?.avatar_url || '')
      event.target.value = ''
      return
    }
    setFileError('')
    setFileName(file.name)
    setPreviewUrl(URL.createObjectURL(file))
  }

  return (
    <form
      action={action}
      noValidate
      encType="multipart/form-data"
      onSubmit={(event) => {
        if (fileError) event.preventDefault()
      }}
    >
      {isEdit && <input type="hidden" name="id" value={testimonial.id} />}
      <p className={formStyles.requiredNote}>
        Fields marked <span className={formStyles.required}>*</span> are required. All other fields are optional.
      </p>
      <div className={styles.formGrid}>
        <label className="field" style={{ gridColumn: '1 / -1' }}>
          <span>
            Quote <span className={formStyles.required} aria-hidden="true">*</span>{' '}
            <span className="hint">(required)</span>
          </span>
          <textarea
            className="textarea"
            name="quote"
            required
            maxLength={2000}
            defaultValue={testimonial?.quote || ''}
            placeholder="What did the client say about working with Double A PR?"
          />
        </label>
        <label className="field">
          <span>
            Author name <span className={formStyles.required} aria-hidden="true">*</span>{' '}
            <span className="hint">(required)</span>
          </span>
          <input
            className="input"
            type="text"
            name="author_name"
            required
            maxLength={120}
            defaultValue={testimonial?.author_name || ''}
            placeholder="Jane Doe"
          />
        </label>
        <label className="field">
          <span>
            Role / title <span className="hint">(optional)</span>
          </span>
          <input
            className="input"
            type="text"
            name="author_title"
            maxLength={160}
            defaultValue={testimonial?.author_title || ''}
            placeholder="Communications Manager"
          />
        </label>
        <label className="field">
          <span>
            Company / organisation <span className="hint">(optional)</span>
          </span>
          <input
            className="input"
            type="text"
            name="company"
            maxLength={160}
            defaultValue={testimonial?.company || ''}
            placeholder="Organisation name"
          />
        </label>
        <label className="field">
          <span>
            Display order <span className="hint">(optional)</span>
          </span>
          <input
            className="input"
            type="number"
            name="sort_order"
            step="1"
            min="-100000"
            max="100000"
            defaultValue={testimonial?.sort_order ?? 0}
          />
          <span className="hint">Lower numbers appear first.</span>
        </label>
        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <span className={formStyles.labelText}>
            Avatar image <span className="hint">(optional)</span>
          </span>
          <div className={formStyles.uploadGrid}>
            <div>
              <label className={formStyles.uploadBox}>
                <span className={formStyles.uploadLabel}>Upload an image</span>
                <input
                  className="input"
                  type="file"
                  name="avatar_file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileChange}
                />
                <span className={formStyles.uploadHint}>JPG, PNG, WebP or GIF up to 5 MB. Uploading a new file replaces the current image.</span>
                {fileName && <span className={formStyles.selectedFile}>Selected: {fileName}</span>}
                {fileError && <span className={formStyles.fileError} role="alert">{fileError}</span>}
              </label>
            </div>
            <label className={formStyles.urlField}>
              <span className={formStyles.urlLabel}>…or image URL <span className="hint">(optional)</span></span>
              <input
                className="input"
                type="url"
                name="avatar_url"
                maxLength={500}
                defaultValue={testimonial?.avatar_url || ''}
                placeholder="https://..."
              />
              <span className={formStyles.uploadHint}>Used only when no image file is uploaded. Leave both empty to show the author&apos;s initials.</span>
            </label>
            {previewUrl && (
              <div className={formStyles.previewWrap}>
                <img src={previewUrl} alt="Avatar preview" className={formStyles.preview} />
                <span className={formStyles.previewLabel}>Preview</span>
              </div>
            )}
          </div>
        </div>
        <label className={styles.preferenceItem} style={{ gridColumn: '1 / -1', marginBottom: '1.125rem' }}>
          <input
            type="checkbox"
            name="published"
            defaultChecked={isEdit ? Boolean(testimonial?.published) : true}
          />
          <span className={styles.preferenceText}>
            <span className={styles.preferenceTitle}>Show on the website</span>
            <span className={styles.preferenceDesc}>Published testimonials appear on the homepage.</span>
          </span>
        </label>
      </div>
      <div className={styles.formActions}>
        <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit" disabled={Boolean(fileError)}>
          {isEdit ? 'Save changes' : 'Add testimonial'}
        </button>
      </div>
    </form>
  )
}

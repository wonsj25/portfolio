'use client'

import { useState } from 'react'
import { profile, showPending } from '@/lib/works'
import { Pending } from './parts'

export function ContactCard() {
  const [status, setStatus] = useState('')
  const { email, tools } = profile
  if (!email && !tools && !showPending) return null

  async function copy() {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setStatus('복사됨')
    } catch {
      setStatus('복사하지 못했습니다. 주소를 길게 눌러 복사해 주세요')
    }
    setTimeout(() => setStatus(''), 2000)
  }

  return (
    <section aria-labelledby="contact-title" className="contact">
      <h3 id="contact-title">연락처</h3>
      <dl>
        {(email || showPending) && (
          <div>
            <dt>이메일</dt>
            <dd>
              {email ? (
                <button type="button" onClick={copy} aria-label={`이메일 ${email} 복사`}>
                  {email}
                </button>
              ) : (
                <Pending />
              )}
              <span role="status">{status}</span>
            </dd>
          </div>
        )}
        {(tools || showPending) && (
          <div>
            <dt>사용 툴</dt>
            <dd>{tools ?? <Pending />}</dd>
          </div>
        )}
      </dl>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, Loader, User, Mail, Phone, MessageSquare } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { inquiryApi } from '@/utils/api'
import { useLang } from '@/store/LangContext'

export default function InquiryForm({ vehicle }) {
  const { t } = useLang()
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' })
  const [submitted, setSubmitted] = useState(false)

  const mutation = useMutation({
    mutationFn: (data) => inquiryApi.create({ ...data, vehicleId: vehicle.id }),
    onSuccess: () => setSubmitted(true),
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    mutation.mutate(form)
  }

  if (submitted) return (
    <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
      className="flex flex-col items-center text-center py-10 gap-4">
      <div className="w-14 h-14 border border-gold-500 flex items-center justify-center animate-glow-gold">
        <CheckCircle size={24} className="text-gold-400" />
      </div>
      <div>
        <h4 className="font-headline font-semibold text-cream text-lg mb-1">{t('inq_success_title')}</h4>
        <p className="text-ink-500 text-sm">{t('inq_success_sub')}</p>
      </div>
    </motion.div>
  )

  const Field = ({ icon: Icon, children }) => (
    <div className="relative">
      <Icon size={13} className="absolute left-3 top-3.5 text-ink-600" />
      {children}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field icon={User}>
          <input type="text" placeholder={`${t('inq_name')} *`} value={form.name}
            onChange={e => setForm(p=>({...p, name:e.target.value}))}
            className="input-field pl-9" required />
        </Field>
        <Field icon={Mail}>
          <input type="email" placeholder={`${t('inq_email')} *`} value={form.email}
            onChange={e => setForm(p=>({...p, email:e.target.value}))}
            className="input-field pl-9" required />
        </Field>
      </div>
      <Field icon={Phone}>
        <input type="tel" placeholder={t('inq_phone')} value={form.phone}
          onChange={e => setForm(p=>({...p, phone:e.target.value}))}
          className="input-field pl-9" />
      </Field>
      <Field icon={MessageSquare}>
        <textarea placeholder={`${t('inq_message')} — ${vehicle.brand} ${vehicle.model} *`}
          value={form.message} onChange={e => setForm(p=>({...p, message:e.target.value}))}
          rows={4} className="input-field pl-9 resize-none" required />
      </Field>

      {mutation.isError && (
        <p className="text-red-400 font-mono text-xs">{t('inq_error')}</p>
      )}

      <button type="submit" disabled={mutation.isPending}
        className="btn-gold w-full justify-center disabled:opacity-60">
        {mutation.isPending
          ? <><Loader size={15} className="animate-spin" /> {t('inq_sending')}</>
          : <><Send size={15} /> {t('inq_send')}</>
        }
      </button>
      <p className="font-mono text-[9px] text-ink-600 text-center uppercase tracking-widest">{t('inq_footer')}</p>
    </form>
  )
}

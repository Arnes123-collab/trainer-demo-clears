"use client";

import { useState } from "react";
import { useSiteContent } from "@/lib/site-content/useSiteContent";

type FormData = { name:string; age:string; weight:string; height:string; goal:string; experience:string; injuries:string; location:string; frequency:string; whatsapp:string; instagram:string; };
const initialForm: FormData = { name:'', age:'', weight:'', height:'', goal:'', experience:'', injuries:'', location:'', frequency:'', whatsapp:'', instagram:'' };
const inputClass = "w-full bg-[#FFFFFF] border border-[#E5DED3] text-[#222222] font-body text-sm px-4 py-3 placeholder-[#D8D0C4] focus:outline-none focus:border-[#C62828] transition-colors duration-200";
const labelClass = "block font-display text-[#666666] text-xs tracking-[0.2em] uppercase mb-2";

export default function ApplicationForm() {
  const { content } = useSiteContent();
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const locationOptions = content.formLocationOptions;
  const frequencyOptions = content.formFrequencyOptions;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setStatus('loading'); setErrorMsg('');
    try {
      const locationLabel = locationOptions.find((item) => item.value === form.location)?.label || form.location;
      const frequencyLabel = frequencyOptions.find((item) => item.value === form.frequency)?.label || form.frequency;
      const message = [content.formWhatsappMessageIntro, `Имя: ${form.name}`, `Возраст: ${form.age}`, `Вес/рост: ${form.weight} кг / ${form.height} см`, `Цель: ${form.goal}`, form.experience ? `Опыт: ${form.experience}` : null, form.injuries ? `Боли/травмы: ${form.injuries}` : null, `Где тренируюсь: ${locationLabel}`, `Частота: ${frequencyLabel}`, `Мой WhatsApp: ${form.whatsapp}`, form.instagram ? `Instagram: ${form.instagram}` : null].filter(Boolean).join('\n');
      const separator = content.whatsappUrl.includes('?') ? '&' : '?';
      window.open(`${content.whatsappUrl}${separator}text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      setStatus('success'); setForm(initialForm);
    } catch { setStatus('error'); setErrorMsg('Не удалось открыть WhatsApp. Напишите тренеру напрямую по кнопке WhatsApp.'); }
  };
  if (status === 'success') return <section id="form" className="section-padding bg-[#F8F4EC]"><div className="max-w-2xl mx-auto px-4 text-center"><div className="w-16 h-16 border-2 border-[#C62828] flex items-center justify-center mx-auto mb-6"><span className="text-[#C62828] text-3xl">✓</span></div><h2 className="font-display text-[#222222] text-3xl uppercase mb-4">{content.formSuccessTitle}</h2><p className="font-body text-[#666] mb-8">{content.formSuccessText}</p><a href={content.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-display text-sm tracking-[0.15em] uppercase px-8 py-4 bg-[#C62828] text-white hover:bg-[#E53935] transition-colors">Написать в WhatsApp</a></div></section>;
  return (
    <section id="form" className="section-padding bg-[#F8F4EC]"><div className="max-w-3xl mx-auto px-4"><div className="mb-12"><div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-[#C62828]"/><span className="font-display text-[#C62828] text-xs tracking-[0.3em] uppercase">{content.formSectionLabel}</span></div><h2 className="font-display text-[#222222] uppercase" style={{fontSize:'clamp(2rem, 5vw, 3.5rem)'}}>{content.formTitleLine1}<br/><span className="text-[#C62828]">{content.formTitleAccent}</span></h2><p className="font-body text-[#666666] mt-4">{content.freeLessonText}. {content.formDescription}</p></div>
    <form onSubmit={handleSubmit} className="space-y-6"><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className={labelClass}>Имя *</label><input name="name" value={form.name} onChange={handleChange} required placeholder="Как тебя зовут?" className={inputClass}/></div><div><label className={labelClass}>Возраст *</label><input type="number" name="age" value={form.age} onChange={handleChange} required placeholder="Полных лет" min={10} max={90} className={inputClass}/></div></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className={labelClass}>Вес (кг) *</label><input type="number" name="weight" value={form.weight} onChange={handleChange} required placeholder="Ваш вес" className={inputClass}/></div><div><label className={labelClass}>Рост (см) *</label><input type="number" name="height" value={form.height} onChange={handleChange} required placeholder="Ваш рост" className={inputClass}/></div></div>
    <div><label className={labelClass}>Цель *</label><textarea name="goal" value={form.goal} onChange={handleChange} required rows={3} placeholder="Похудеть, набрать силу, убрать боли, подготовиться к старту..." className={inputClass}/></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className={labelClass}>Где тренируетесь?</label><select name="location" value={form.location} onChange={handleChange} className={inputClass}><option value="">Выберите</option>{locationOptions.map((item)=><option key={item.value} value={item.value}>{item.label}</option>)}</select></div><div><label className={labelClass}>Частота тренировок</label><select name="frequency" value={form.frequency} onChange={handleChange} className={inputClass}><option value="">Выберите</option>{frequencyOptions.map((item)=><option key={item.value} value={item.value}>{item.label}</option>)}</select></div></div>
    <div><label className={labelClass}>Опыт тренировок</label><textarea name="experience" value={form.experience} onChange={handleChange} rows={2} placeholder="Новичок, 1 год, 5 лет..." className={inputClass}/></div><div><label className={labelClass}>Боли / травмы</label><textarea name="injuries" value={form.injuries} onChange={handleChange} rows={2} placeholder="Плечи, колени, поясница..." className={inputClass}/></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label className={labelClass}>Ваш WhatsApp *</label><input name="whatsapp" value={form.whatsapp} onChange={handleChange} required placeholder="+7..." className={inputClass}/></div><div><label className={labelClass}>Instagram</label><input name="instagram" value={form.instagram} onChange={handleChange} placeholder="@username" className={inputClass}/></div></div>
    {errorMsg && <p className="text-sm font-semibold text-[#C62828]">{errorMsg}</p>}<button type="submit" disabled={status==='loading'} className="w-full font-display text-sm tracking-[0.18em] uppercase px-8 py-5 bg-[#C62828] text-white hover:bg-[#E53935] transition-colors disabled:opacity-60">{status==='loading'?'Отправка...':'Отправить заявку в WhatsApp'}</button></form></div></section>
  );
}

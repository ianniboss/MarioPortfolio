import './ContactSection.css';
import React, { useState, useRef, useEffect } from 'react';
import { socialLinks, profileData } from '../mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { AlertCircle, CheckCircle2, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import emailjs from '@emailjs/browser';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone
};

const FIELD_IDS = {
  name: 'contact-name',
  email: 'contact-email',
  message: 'contact-message'
};

const ContactSection = () => {
  const { t } = useLanguage();
  const statusBannerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '' // honeypot
  });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [focusRequest, setFocusRequest] = useState(0);
  const [sending, setSending] = useState(false);

  // Move keyboard/screen-reader focus to the status/error summary banner after submit
  useEffect(() => {
    if (focusRequest > 0 && statusBannerRef.current) {
      statusBannerRef.current.focus();
    }
  }, [focusRequest]);

  // Validate all fields simultaneously without clearing user input
  const validateForm = (data) => {
    const nextErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = t.contact.errors.nameRequired;
    }
    if (!data.email.trim()) {
      nextErrors.email = t.contact.errors.emailRequired;
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = t.contact.errors.messageRequired;
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (statusMessage?.type === 'error' && !statusMessage.isValidation) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    // Honeypot check
    if (formData.website && formData.website.trim()) {
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({ type: 'error', isValidation: true, text: t.contact.errors.summary });
      setFocusRequest((n) => n + 1);
      return;
    }

    setErrors({});
    setStatusMessage(null);
    setSending(true);

    try {
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || '';
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '';
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || '';

      if (!serviceId || !templateId || !publicKey || serviceId === 'YOUR_SERVICE_ID') {
        setStatusMessage({ type: 'error', text: t.contact.toastConfigMissing });
        setFocusRequest((n) => n + 1);
        setSending(false);
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
          to_name: 'Ian Bin Syahrul Azlan'
        },
        publicKey
      );

      setStatusMessage({ type: 'success', text: t.contact.toastDescription });
      setFocusRequest((n) => n + 1);
      setFormData({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatusMessage({ type: 'error', text: t.contact.toastFailedDescription });
      setFocusRequest((n) => n + 1);
    } finally {
      setSending(false);
    }
  };

  const errorEntries = Object.entries(errors);

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">{t.contact.title}</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-content">
          <Card className="contact-card">
            <p className="form-required-note">{t.contact.requiredNote}</p>

            {statusMessage && (
              <div
                ref={statusBannerRef}
                role="alert"
                tabIndex={-1}
                className={`form-status-banner ${statusMessage.type}`}
              >
                {statusMessage.type === 'error' ? (
                  <AlertCircle size={18} aria-hidden="true" className="shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-0.5" />
                )}
                <div className="form-status-content">
                  <span>{statusMessage.text}</span>
                  {statusMessage.isValidation && errorEntries.length > 0 && (
                    <ul className="form-error-list">
                      {errorEntries.map(([field, message]) => (
                        <li key={field}>
                          <a href={`#${FIELD_IDS[field]}`} className="form-error-link">
                            {message}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                autoComplete="off"
                aria-hidden="true"
                tabIndex={-1}
                style={{ position: 'absolute', left: '-9999px' }}
              />

              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  {t.contact.name} <span className="required-star" aria-hidden="true">*</span>
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.contact.namePlaceholder}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`game-input ${errors.name ? 'input-error' : ''}`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="field-error-text">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  {t.contact.emailAddress} <span className="required-star" aria-hidden="true">*</span>
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.contact.emailPlaceholder}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`game-input ${errors.email ? 'input-error' : ''}`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="field-error-text">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  {t.contact.message} <span className="required-star" aria-hidden="true">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePlaceholder}
                  rows={5}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`game-input ${errors.message ? 'input-error' : ''}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error-text">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="submit-button" disabled={sending}>
                {sending ? t.contact.sendingBtn : t.contact.sendBtn}
              </Button>
            </form>

            <div className="direct-email-fallback">
              <span>{t.contact.directEmailLabel}</span>
              <a href={`mailto:${profileData.email}`} className="direct-email-link">
                <Mail size={15} aria-hidden="true" />
                <span>{profileData.email}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a href={profileData.phoneHref} className="direct-email-link">
                <Phone size={15} aria-hidden="true" />
                <span>{profileData.phone}</span>
              </a>
            </div>
          </Card>

          <div className="social-links">
            <h3 className="social-title">{t.contact.socialTitle}</h3>
            <div className="social-grid">
              {socialLinks.map((social) => {
                const IconComponent = socialIconMap[social.icon] || Globe;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    data-social={social.icon}
                  >
                    <IconComponent size={24} aria-hidden="true" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

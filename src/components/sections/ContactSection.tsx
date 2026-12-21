'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Form, Input, message } from 'antd';
import { MessageCircle, Loader } from 'lucide-react';
import { saveContactMessage, type ContactFormData } from '@/firebaseConfig';
import {
  CONTACT_PREFILL_EVENT,
  consumeContactPrefill,
  consumeContactProject,
  type ContactPrefill,
  type ContactProject,
} from '@/lib/homeNavigation';

const { TextArea } = Input;

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const blobWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);

  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const [isClient, setIsClient] = useState(false);
  /** Set when the visitor arrived from a case study's "Hire for similar work" button. */
  const [project, setProject] = useState<ContactProject | null>(null);

  const onFinish = async (values: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // Keep a copy in Firebase alongside the email.
      const saved = saveContactMessage(values).then(
        (result) => result.success,
        () => false
      );
      const emailed = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, projectSlug: project?.slug }),
      }).then(
        (res) => res.ok,
        () => false
      );

      // Only report failure when the message reached neither place.
      if (!emailed && !(await saved)) throw new Error('Message was not delivered');

      messageApi.success("Message sent successfully! I'll get back to you soon.");
      setIsSubmitted(true);
      form.resetFields();
      setProject(null);
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      messageApi.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onFinishFailed = () => {
    messageApi.error('Please fill in all required fields correctly.');
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    const prefill = consumeContactPrefill();
    if (prefill) form.setFieldsValue(prefill);
    const fromProject = consumeContactProject();
    if (!fromProject) return;
    setProject(fromProject);
    form.setFieldsValue({
      subject: `Similar work to ${fromProject.title}`,
      message: `Hi Chirag, I saw your ${fromProject.title} project and I'm looking for something similar.\n\n`,
    });
  }, [isClient, form]);

  // "Ask about this" links in the services section.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const { subject, message } = (event as CustomEvent<ContactPrefill>).detail;
      setProject(null);
      // Never replace a message the visitor has written themselves.
      const keepMessage = form.isFieldTouched('message') && form.getFieldValue('message');
      // setFieldsValue, not setFieldValue: the latter logs a false "circular references" warning.
      form.setFieldsValue(keepMessage ? { subject } : { subject, message });
    };
    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, [form]);

  useEffect(() => {
    if (!isClient) return;

    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      if (blobWrapRef.current) blobWrapRef.current.style.display = 'none';
      const bg = document.getElementById('contact-bg');
      if (bg) bg.style.display = 'none';
      gsap.set([blobRef.current, titleRef.current, leftTextRef.current, formContainerRef.current], {
        clearProps: 'all',
      });
      if (leftTextRef.current) gsap.set(leftTextRef.current, { opacity: 1, y: 0 });
      if (formContainerRef.current) gsap.set(formContainerRef.current, { opacity: 1, y: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Toggle visibility of contact layers
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top bottom',
        endTrigger: '#footer',
        end: 'bottom bottom',
        onEnter: () => {
          if (blobWrapRef.current) blobWrapRef.current.style.visibility = 'visible';
          const bg = document.getElementById('contact-bg');
          if (bg) bg.style.display = 'block';
        },
        onLeave: () => {
          if (blobWrapRef.current) blobWrapRef.current.style.visibility = 'hidden';
          const bg = document.getElementById('contact-bg');
          if (bg) bg.style.display = 'none';
        },
        onLeaveBack: () => {
          if (blobWrapRef.current) blobWrapRef.current.style.visibility = 'hidden';
          const bg = document.getElementById('contact-bg');
          if (bg) bg.style.display = 'none';
        },
        onEnterBack: () => {
          if (blobWrapRef.current) blobWrapRef.current.style.visibility = 'visible';
          const bg = document.getElementById('contact-bg');
          if (bg) bg.style.display = 'block';
        },
      });

      if (blobWrapRef.current) {
        blobWrapRef.current.style.visibility = 'hidden';
      }

      // Master scrubbing timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#contact',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      // Scale up the beautiful white blob background
      tl.fromTo(
        blobRef.current,
        { scale: 0 },
        { scale: 1, duration: 0.6, ease: 'none' },
        0
      );

      // Hide the scroll timeline markers on entry
      tl.to(['#scroll-timeline', '#scroll-pct'], { opacity: 0, duration: 0.08 }, 0.1);

      // Title slides in from the right edge
      gsap.set(titleRef.current, {
        yPercent: 0,
        x: () => window.innerWidth * 1.1,
      });
      tl.to(
        titleRef.current,
        {
          x: 0,
          duration: 0.3,
          ease: 'power3.out',
        },
        0.18
      );


      // Reveal left-side collaborative text
      tl.fromTo(
        leftTextRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
        0.28
      );

      // Reveal contact form
      tl.fromTo(
        formContainerRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
        0.32
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isClient]);

  if (!isClient) return null;

  return (
    <div ref={containerRef}>
      {contextHolder}
      <div className="contact-bg" id="contact-bg" />
      
      <div className="contact-blob-wrap" id="contact-blob-wrap" ref={blobWrapRef}>
        <div className="contact-blob" id="contact-blob" ref={blobRef} />
      </div>

      <section className="contact" id="contact">
        <div className="contact-pin" id="contact-pin">
          <div className="contact-title" id="contact-title" ref={titleRef}>
            Let&apos;s <span className="other-accent">talk.</span>
          </div>

          <div className="contact-left-text" id="contact-left-text" ref={leftTextRef}>
            <p>
              If you have any query or want to collaborate, please fill out this form and reach out to us. Let&apos;s build something exceptional together.
            </p>
          </div>


          {/* Premium Light-Glassmorphic Contact Form */}
          <div className="contact-form-wrap" ref={formContainerRef}>
            {isSubmitted ? (
              <div className="contact-form-success">
                <div className="success-icon-wrap">
                  <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I&apos;ll get back to you soon!</p>
              </div>
            ) : (
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                requiredMark={(label, { required }) => (
                  <span className="flex items-center gap-1">
                    {required && <span className="text-accent">*</span>}
                    {label}
                  </span>
                )}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Form.Item
                    name="name"
                    label={<span className="form-label">Name</span>}
                    rules={[
                      { required: true, message: 'Please enter your name' },
                      { min: 2, message: 'Name must be at least 2 characters' }
                    ]}
                    className="mb-0"
                  >
                    <Input
                      placeholder="Your name"
                      size="large"
                      className="form-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label={<span className="form-label">Email</span>}
                    rules={[
                      { required: true, message: 'Please enter your email' },
                      { type: 'email', message: 'Please enter a valid email' }
                    ]}
                    className="mb-0"
                  >
                    <Input
                      placeholder="Your email"
                      size="large"
                      className="form-input"
                    />
                  </Form.Item>
                </div>

                <Form.Item
                  name="subject"
                  label={<span className="form-label">Subject</span>}
                  rules={[
                    { required: true, message: 'Please enter a subject' },
                    { min: 5, message: 'Subject must be at least 5 characters' }
                  ]}
                  className="mb-0"
                >
                  <Input
                    placeholder="Subject"
                    size="large"
                    className="form-input"
                  />
                </Form.Item>

                <Form.Item
                  name="message"
                  label={<span className="form-label">Message</span>}
                  rules={[
                    { required: true, message: 'Please enter your message' },
                    { min: 10, message: 'Message must be at least 10 characters' }
                  ]}
                  className="mb-4"
                >
                  <TextArea
                    placeholder="Tell me about your project or say hello..."
                    rows={4}
                    className="form-input form-textarea"
                  />
                </Form.Item>

                <Form.Item className="mb-0">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`form-submit-btn ${isSubmitting ? "loading" : ""}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </Form.Item>
              </Form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
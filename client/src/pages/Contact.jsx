
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

import { siteConfig } from '../config/siteConfig';
import { Button } from '../components/common/Button';
import { Input, TextArea } from '../components/common/Input';
import { validateForm } from '../utils/validation';

export const Contact = () => {
  // Initialize EmailJS
  useEffect(() => {
    try {
      emailjs.init("XbyEQb6MhrbyArKfF");
      console.log("EmailJS initialized successfully");
    } catch (error) {
      console.error("EmailJS init error:", error);
    }
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));

    setSubmitError('');
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setSubmitted(false);
    setSubmitError('');

    const validationErrors = validateForm(
      formData,
      ['name', 'email', 'message']
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const serviceId = "service_uf142yd";
      const templateId = "template_kk87rrn";

      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        message: formData.message.trim()
      };

      console.log('Sending email with params:', templateParams);

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams
      );

      console.log('Email sent successfully:', response);
      setSubmitted(true);

      setFormData({
        name: '',
        email: '',
        message: ''
      });

      setErrors({});

    } catch (error) {
      console.error('EmailJS Error Details:', {
        message: error.message,
        status: error.status,
        text: error.text,
        fullError: error
      });

      let errorMsg = 'Unable to send your message. ';

      if (error.status === 404) {
        errorMsg += 'Service or template not found. Check your EmailJS IDs.';
      } else if (error.status === 401) {
        errorMsg += 'Authentication failed. Check your public key.';
      } else if (error.message) {
        errorMsg += error.message;
      } else {
        errorMsg += 'Please try again or contact us directly.';
      }

      setSubmitError(errorMsg);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="bg-primary-500 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="text-xl opacity-90">
            We'd love to hear from you!
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">

            {/* Phone */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Phone
                  className="text-primary-500 flex-shrink-0 mt-1"
                  size={24}
                />

                <div>
                  <h3 className="font-bold mb-2">Phone</h3>

                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-primary-500 hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Mail
                  className="text-primary-500 flex-shrink-0 mt-1"
                  size={24}
                />

                <div>
                  <h3 className="font-bold mb-2">Email</h3>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-primary-500 hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <MessageCircle
                  className="text-primary-500 flex-shrink-0 mt-1"
                  size={24}
                />

                <div>
                  <h3 className="font-bold mb-2">WhatsApp</h3>

                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-500 hover:underline"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <MapPin
                  className="text-primary-500 flex-shrink-0 mt-1"
                  size={24}
                />

                <div>
                  <h3 className="font-bold mb-2">Address</h3>

                  <p className="text-dark-100 text-sm">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Store Hours */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Clock
                  className="text-primary-500 flex-shrink-0 mt-1"
                  size={24}
                />

                <div>
                  <h3 className="font-bold mb-2">
                    Store Hours
                  </h3>

                  <p className="text-dark-100 text-sm">
                    {siteConfig.openingTime} - {siteConfig.closingTime}
                    <br />
                    Every Day
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="border rounded p-8">

              <h2 className="text-2xl font-bold mb-6">
                Send us a Message
              </h2>

              {/* Success Message */}
              {submitted && (
                <div
                  role="status"
                  className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded flex items-start gap-3"
                >
                  <CheckCircle
                    size={22}
                    className="flex-shrink-0"
                  />

                  <div>
                    <p className="font-semibold">
                      Message sent successfully!
                    </p>

                    <p className="text-sm mt-1">
                      Thank you for contacting us.
                      We'll get back to you soon.
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded flex items-start gap-3"
                >
                  <AlertCircle
                    size={22}
                    className="flex-shrink-0"
                  />

                  <p className="text-sm">
                    {submitError}
                  </p>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                <Input
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="Enter your full name"
                  disabled={loading}
                  required
                />

                <Input
                  label="Your Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="Enter your email address"
                  disabled={loading}
                  required
                />

                <TextArea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                  disabled={loading}
                  rows="6"
                  placeholder="Tell us how we can help..."
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2
                        size={20}
                        className="animate-spin"
                      />
                      Sending Message...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </Button>

              </form>

              <p className="text-dark-100 text-sm mt-6 p-4 bg-light-100 rounded">
                For immediate assistance, please call us
                or connect with us on WhatsApp.
                We look forward to hearing from you!
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

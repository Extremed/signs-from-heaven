import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact-form`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Thank you for your message. We will respond soon!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center mb-8">
          Contact Us
        </h1>

        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="cormorant-font text-lg leading-relaxed space-y-4 text-center">
            <p>
              We welcome your questions, comments, and obesrvations.
            </p>
            <p className="text-amber-200 font-semibold">
              Thus says YEHOVAH: "Let not the <span className="text-amber-400 font-semibold">WISE</span> glory in his wisdom, Let not the <span className="text-amber-400 font-semibold">MIGHTY</span> glory in his might, Nor let the <span className="text-amber-400 font-semibold">RICH</span> glory in his riches; But let him who glories glory in this, <span className="text-amber-400 font-semibold">That he UNDERSTANDS and KNOWS ME</span>, That I YEHOVAH, exercising lovingkindness, judgment, and righteousness in the earth. For in these I delight," says YEHOVAH."
- Jeremiah 9:23-24
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="glass-effect rounded-xl p-6">
            <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6">
              Get in Touch
            </h2>
            <div className="space-y-4 cormorant-font text-lg">
              <div className="flex items-start gap-3">
                <Mail size={24} className="text-amber-300 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-amber-200">Email</p>
                  <p>info@signsfromheaven.org</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={24} className="text-amber-300 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-amber-200">Phone</p>
                  <p>Available upon request</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={24} className="text-amber-300 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-amber-200">Location</p>
                  <p>Texas</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-xl p-6">
            <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6">
              Prayer Requests
            </h2>
            <p className="cormorant-font text-lg mb-4">
              We will lift you up "Praying always with all prayer and supplication in the Spirit"
- Ephesians 6:18
            </p>
            <p className="cormorant-font text-base text-amber-200 italic">
              "The prayer of a righteous person is powerful and effective." - James 5:16
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6">
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="cormorant-font text-lg block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-amber-300/30 rounded-lg focus:outline-none focus:border-amber-300 transition-colors cormorant-font text-lg"
                />
              </div>
              <div>
                <label htmlFor="email" className="cormorant-font text-lg block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-amber-300/30 rounded-lg focus:outline-none focus:border-amber-300 transition-colors cormorant-font text-lg"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="cormorant-font text-lg block mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-900/50 border border-amber-300/30 rounded-lg focus:outline-none focus:border-amber-300 transition-colors cormorant-font text-lg"
              />
            </div>
            <div>
              <label htmlFor="message" className="cormorant-font text-lg block mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-slate-900/50 border border-amber-300/30 rounded-lg focus:outline-none focus:border-amber-300 transition-colors cormorant-font text-lg resize-none"
              />
            </div>
            {submitStatus.type && (
              <div
                className={`p-4 rounded-lg ${
                  submitStatus.type === 'success'
                    ? 'bg-green-900/50 border border-green-500/50 text-green-200'
                    : 'bg-red-900/50 border border-red-500/50 text-red-200'
                } cormorant-font text-lg`}
              >
                {submitStatus.message}
              </div>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg transition-colors cinzel-font text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

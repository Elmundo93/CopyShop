"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const [ok, setOk] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('/api/kontakt', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        setOk(true);
        (e.target as HTMLFormElement).reset();
      } else {
        setOk(false);
      }
    } catch {
      setOk(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-gray-900 dark:text-white">
          Kontaktformular
        </CardTitle>
        <p className="text-gray-600 dark:text-gray-300">
          Füllen Sie das Formular aus und wir melden uns zeitnah bei Ihnen
        </p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot and timestamp */}
          <input type="text" name="hp" className="hidden" tabIndex={-1} aria-hidden="true" />
          <input type="hidden" name="ts" value={Date.now().toString()} />
          
          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Name *
            </label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Ihr vollständiger Name"
              className="border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>
          
          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              E-Mail-Adresse *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="ihre.email@beispiel.de"
              className="border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>
          
          {/* Phone Field */}
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Telefonnummer
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+49 123 456789"
              className="border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>
          
          {/* Subject Field */}
          <div className="space-y-2">
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Betreff
            </label>
            <Input
              id="subject"
              name="subject"
              type="text"
              placeholder="Worum geht es?"
              className="border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-emerald-500"
            />
          </div>
          
          {/* Message Field */}
          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Nachricht *
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Beschreiben Sie Ihr Anliegen..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-gray-800 dark:text-white"
            />
          </div>
          
          {/* Privacy Notice */}
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p>
              Mit dem Absenden des Formulars erklären Sie sich damit einverstanden, dass Ihre Daten 
              zur Bearbeitung Ihrer Anfrage verwendet werden. Weitere Informationen finden Sie in unserer 
              <a href="/datenschutz" className="text-emerald-600 dark:text-emerald-400 hover:underline ml-1">
                Datenschutzerklärung
              </a>.
            </p>
          </div>
          
          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-lg font-medium disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Wird gesendet...
              </div>
            ) : (
              "Nachricht senden"
            )}
          </Button>
          
          {/* Status Messages */}
          {ok === true && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-emerald-800 dark:text-emerald-200">
                    Nachricht erfolgreich gesendet!
                  </div>
                  <div className="text-sm text-emerald-700 dark:text-emerald-300">
                    Vielen Dank für Ihre Anfrage. Wir melden uns zeitnah bei Ihnen.
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {ok === false && (
            <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-red-800 dark:text-red-200">
                    Fehler beim Senden
                  </div>
                  <div className="text-sm text-red-700 dark:text-red-300">
                    Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}


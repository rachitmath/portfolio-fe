import { Injectable, signal } from '@angular/core';
import emailjs from '@emailjs/browser';
import { ContactFormData } from '../models/portfolio.models';
import { environment } from '../../../environments/environment';

export type { ContactFormData };

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly EMAILJS_PUBLIC_KEY = environment.emailjs.publicKey;
  private readonly EMAILJS_SERVICE_ID = environment.emailjs.serviceId;
  private readonly EMAILJS_ADMIN_TEMPLATE_ID = environment.emailjs.adminTemplateId;
  private readonly EMAILJS_AUTO_REPLY_TEMPLATE_ID = environment.emailjs.autoReplyTemplateId;

  readonly isLoading = signal(false);
  readonly isSuccess = signal(false);
  readonly error = signal<string | null>(null);

  validateForm(data: ContactFormData): ValidationResult {
    const errors: Record<string, string> = {};

    if (!data.name.trim()) {
      errors['name'] = 'Name is required';
    } else if (data.name.trim().length < 2) {
      errors['name'] = 'Name must be at least 2 characters';
    }

    if (!data.email.trim()) {
      errors['email'] = 'Email is required';
    } else if (!this.isValidEmail(data.email)) {
      errors['email'] = 'Please enter a valid email address';
    }

    if (!data.service) {
      errors['service'] = 'Please select a service';
    }

    if (!data.message.trim()) {
      errors['message'] = 'Message is required';
    } else if (data.message.trim().length < 10) {
      errors['message'] = 'Message must be at least 10 characters';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  async sendEmail(data: ContactFormData): Promise<boolean> {
    const validation = this.validateForm(data);
    if (!validation.isValid) {
      this.error.set(Object.values(validation.errors)[0]);
      return false;
    }

    this.isLoading.set(true);
    this.error.set(null);
    this.isSuccess.set(false);

    const adminParams = {
      from_name: data.name,
      from_email: data.email,
      service: this.getServiceLabel(data.service),
      message: data.message,
      to_email: 'rachitmath06@gmail.com'
    };

    try {
      await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.EMAILJS_ADMIN_TEMPLATE_ID,
        adminParams,
        this.EMAILJS_PUBLIC_KEY
      );
    } catch (err) {
      console.error('Admin email failed:', err);
      this.error.set('Failed to send message. Please try again or contact directly via email.');
      this.isLoading.set(false);
      return false;
    }

    const autoReplyParams = {
      to_name: data.name,
      service: this.getServiceLabel(data.service),
      to_email: data.email,
      from_name: 'Rachit Mathur'
    };

    try {
      await emailjs.send(
        this.EMAILJS_SERVICE_ID,
        this.EMAILJS_AUTO_REPLY_TEMPLATE_ID,
        autoReplyParams,
        this.EMAILJS_PUBLIC_KEY
      );
    } catch (err) {
      console.error('Auto-reply email failed (non-critical):', err);
    }

    this.isSuccess.set(true);
    this.isLoading.set(false);
    return true;
  }

  reset(): void {
    this.isLoading.set(false);
    this.isSuccess.set(false);
    this.error.set(null);
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private getServiceLabel(service: string): string {
    const labels: Record<string, string> = {
      role: 'Full-Time Role / Hiring',
      backend: 'Backend Architecture',
      fullstack: 'Full-Stack Engineering',
      ai: 'Applied AI Engineering',
      consulting: 'Technical Consulting',
      other: 'Other'
    };
    return labels[service] || service;
  }
}

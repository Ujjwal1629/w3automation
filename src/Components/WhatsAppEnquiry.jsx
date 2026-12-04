import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppEnquiry.css';

export const WHATSAPP_NUMBER = '918810201221';

export const DEFAULT_ENQUIRY_MESSAGE =
  "Hi Hemant, I have an enquiry regarding the AI & ML Testing Professional Course. I'd like to know more about the syllabus, upcoming batch schedule and fees. Please share the details.";

export const getWhatsAppLink = (message = DEFAULT_ENQUIRY_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Inline call-to-action button
export const WhatsAppButton = ({
  label = 'Enquire on WhatsApp',
  message,
  className = '',
}) => (
  <a
    href={getWhatsAppLink(message)}
    target="_blank"
    rel="noopener noreferrer"
    className={`wa-btn ${className}`}
  >
    <FaWhatsapp className="wa-btn-icon" />
    {label}
  </a>
);

// Floating button fixed to the bottom-right corner
export const WhatsAppFloat = ({ message }) => (
  <a
    href={getWhatsAppLink(message)}
    target="_blank"
    rel="noopener noreferrer"
    className="wa-float"
    aria-label="Chat with us on WhatsApp"
  >
    <FaWhatsapp className="wa-float-icon" />
    <span className="wa-float-text">
      <strong>Learn AI Testing</strong>
      <small>Chat with us on WhatsApp</small>
    </span>
  </a>
);

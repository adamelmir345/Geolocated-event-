import { useState, useEffect, useRef } from 'react';
import { Share2, Facebook, Twitter, MessageCircle, Linkedin, Mail, Copy, Check } from 'lucide-react';
import { eventAPI } from '../../services/api';
import type { Event } from '../../types';
import './Share.css';

interface ShareProps {
  event: Event;
}

const Share = ({ event }: ShareProps) => {
  const [shareLinks, setShareLinks] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadShareLinks();
  }, [event.id_event]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const loadShareLinks = async () => {
    try {
      const response = await eventAPI.getShareLinks(event.id_event);
      if (response.success) {
        setShareLinks(response.shareLinks);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des liens de partage:', error);
    }
  };

  const handleShare = (platform: string, url: string) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleCopyLink = () => {
    if (shareLinks?.direct) {
      navigator.clipboard.writeText(shareLinks.direct);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  if (!shareLinks) return null;

  return (
    <div 
      ref={containerRef}
      className="share-event-container"
    >
      <button className="share-button" onClick={toggleMenu}>
        <Share2 size={18} />
        Partager
      </button>
      
      {isOpen && (
        <div className="share-menu">
          <button
            className="share-option"
            onClick={() => handleShare('facebook', shareLinks.facebook)}
          >
            <Facebook size={20} />
            Facebook
          </button>
          <button
            className="share-option"
            onClick={() => handleShare('twitter', shareLinks.twitter)}
          >
            <Twitter size={20} />
            Twitter
          </button>
          <button
            className="share-option"
            onClick={() => handleShare('whatsapp', shareLinks.whatsapp)}
          >
            <MessageCircle size={20} />
            WhatsApp
          </button>
          <button
            className="share-option"
            onClick={() => handleShare('linkedin', shareLinks.linkedin)}
          >
            <Linkedin size={20} />
            LinkedIn
          </button>
          <button
            className="share-option"
            onClick={() => handleShare('email', shareLinks.email)}
          >
            <Mail size={20} />
            Email
          </button>
          <button className="share-option" onClick={handleCopyLink}>
            {copied ? <Check size={20} /> : <Copy size={20} />}
            {copied ? 'Copié!' : 'Copier le lien'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Share;


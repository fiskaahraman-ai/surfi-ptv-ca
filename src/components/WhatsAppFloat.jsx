import { IconChat } from './Icons';
import { waLink, wa } from '@/config/site';

// Fixed WhatsApp button (server component, no JavaScript).
export default function WhatsAppFloat() {
  return (
    <div className="sw-float">
      <a className="sw-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Surf IPTV on WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}

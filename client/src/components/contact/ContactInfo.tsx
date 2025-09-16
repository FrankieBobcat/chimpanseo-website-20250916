import { Mail, Phone, MapPin, Clock } from "lucide-react";

interface ContactInfoItem {
  icon: React.ReactNode;
  title: string;
  details: string[];
  action?: string | null;
}

const ContactInfo = () => {
  // Contact information data
  const contactInfoItems: ContactInfoItem[] = [
    {
      icon: <Mail className="h-6 w-6 text-green-dark" />,
      title: "Email Us",
      details: ["info@chimpanseo.com", "support@chimpanseo.com"],
      action: "mailto:info@chimpanseo.com"
    },
    {
      icon: <Phone className="h-6 w-6 text-green-dark" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Mon-Fri, 9am-5pm EST"],
      action: "tel:+15551234567"
    },
    {
      icon: <MapPin className="h-6 w-6 text-green-dark" />,
      title: "Our Office",
      details: ["Digital Hub, 123 Marketing St", "Business District, NY 10001"],
      action: "https://maps.google.com"
    },
    {
      icon: <Clock className="h-6 w-6 text-green-dark" />,
      title: "Business Hours",
      details: ["Monday to Friday: 9am - 5pm", "Weekend: Closed"],
      action: null
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {contactInfoItems.map((item, index) => (
        <div 
          key={index}
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
        >
          <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            {item.icon}
          </div>
          <h3 className="text-xl font-bold mb-3 text-text-black">{item.title}</h3>
          <div className="space-y-1 mb-4">
            {item.details.map((detail, i) => (
              <p key={i} className="text-text-gray">{detail}</p>
            ))}
          </div>
          {item.action && (
            <a 
              href={item.action} 
              className="inline-block text-green-dark hover:text-green-base font-medium transition-colors duration-300"
            >
              Contact →
            </a>
          )}
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
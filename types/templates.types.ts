export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
}

export interface NotFoundData {
  code: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryButton: {
    text: string;
    url: string;
  };
  secondaryButton: {
    text: string;
    url: string;
  };
  badge: {
    icon: string;
    label: string;
  };
  highlights: FeatureItem[];
  image: string;
  imageAlt: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  quote: {
    text: string;
    name: string;
    role: string;
  };
  stats: StatItem[];
  badge: {
    icon: string;
    value: string;
    label: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface MenuTag {
  id: string;
  label: string;
}

export interface MenuItem {
  id: string;
  title: string;
  text: string;
  price: string;
  tags: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export interface MenuData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  filterLabel: string;
  tags: MenuTag[];
  note: string;
  categories: MenuCategory[];
}

export interface PopularItem {
  id: string;
  tag: string;
  title: string;
  text: string;
  price: string;
  image: string;
  imageAlt: string;
}

export interface PopularData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  items: PopularItem[];
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FeatureItem[];
  image: string;
  imageAlt: string;
}

export interface EventItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  capacity: string;
  image: string;
  imageAlt: string;
}

export interface EventsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  capacityLabel: string;
  detailsText: string;
  detailsUrl: string;
  items: EventItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  dish: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  ratingLabel: string;
  dishLabel: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  help: {
    icon: string;
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface BookingFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    guests: FormField;
    date: FormField;
    time: FormField;
    occasion: FormField;
    message: FormField;
  };
  guestOptions: string[];
  timeOptions: string[];
  occasionOptions: string[];
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
  };
  form: {
    title: string;
    text: string;
  };
  image: string;
  imageAlt: string;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface SavouraTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
    NotFound: NotFoundData;
  };
  categories: {
    Restaurant: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Menu?: Variants<MenuData>;
        Popular?: Variants<PopularData>;
        Why?: Variants<WhyData>;
        Events?: Variants<EventsData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        Booking?: Variants<BookingFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}

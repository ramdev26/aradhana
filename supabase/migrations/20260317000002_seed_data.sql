-- Aradhana seed: templates, pricing plans, platform settings

insert into public.invitation_templates
  (slug, name, description, category, colour_tags, is_premium, sort_order, default_settings)
values
  (
    'classic-ivory-gold',
    'Classic Ivory and Gold',
    'Timeless ivory stationery with champagne gold accents — elegant and warm.',
    'Elegant',
    array['ivory', 'gold', 'cream'],
    false,
    1,
    '{"primaryColor":"#C6A66B","accentColor":"#87947B","backgroundColor":"#FAF8F3","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"ornate"}'::jsonb
  ),
  (
    'floral-garden',
    'Floral Garden',
    'Soft botanical borders and romantic florals for a garden celebration.',
    'Floral',
    array['blush', 'sage', 'floral'],
    false,
    2,
    '{"primaryColor":"#C6A66B","accentColor":"#87947B","backgroundColor":"#FAF8F3","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"floral"}'::jsonb
  ),
  (
    'minimalist-modern',
    'Minimalist Modern',
    'Clean typography, generous space, and a contemporary feel.',
    'Minimalist',
    array['white', 'charcoal', 'minimal'],
    false,
    3,
    '{"primaryColor":"#292725","accentColor":"#C6A66B","backgroundColor":"#FFFFFF","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"minimal"}'::jsonb
  ),
  (
    'luxury-black-gold',
    'Luxury Black and Gold',
    'Dramatic charcoal fields with luminous gold detailing.',
    'Luxury',
    array['black', 'gold', 'luxury'],
    true,
    4,
    '{"primaryColor":"#C6A66B","accentColor":"#EDE5D9","backgroundColor":"#292725","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"luxury"}'::jsonb
  ),
  (
    'sage-green-elegance',
    'Sage Green Elegance',
    'Calm sage greens with soft ivory — serene and refined.',
    'Romantic',
    array['sage', 'ivory', 'green'],
    false,
    5,
    '{"primaryColor":"#87947B","accentColor":"#C6A66B","backgroundColor":"#FAF8F3","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"sage"}'::jsonb
  ),
  (
    'traditional-sri-lankan',
    'Traditional Sri Lankan Inspired',
    'Motifs and warmth inspired by Sri Lankan wedding traditions.',
    'Cultural',
    array['gold', 'maroon', 'traditional'],
    false,
    6,
    '{"primaryColor":"#C6A66B","accentColor":"#8B3A3A","backgroundColor":"#FAF8F3","headingFont":"Cormorant Garamond","bodyFont":"Source Sans 3","coverStyle":"traditional"}'::jsonb
  );

insert into public.pricing_plans
  (slug, name, description, price_lkr, features, max_photos, max_events, rsvp_enabled, custom_slug, sort_order)
values
  (
    'essential',
    'Essential',
    'Everything you need for a beautiful digital invitation.',
    4900,
    '["1 invitation design","Up to 5 photos","RSVP collection","WhatsApp sharing","QR code"]'::jsonb,
    5,
    3,
    true,
    false,
    1
  ),
  (
    'premium',
    'Premium',
    'More photos, events, and a custom invitation link.',
    8900,
    '["All Essential features","Up to 20 photos","Unlimited events","Custom invitation URL","Priority support"]'::jsonb,
    20,
    10,
    true,
    true,
    2
  ),
  (
    'signature',
    'Signature',
    'The full Aradhana experience for your celebration.',
    14900,
    '["All Premium features","Premium templates","Gallery showcase","CSV RSVP export","Dedicated guidance"]'::jsonb,
    50,
    20,
    true,
    true,
    3
  );

insert into public.platform_settings (key, value) values
  ('brand', '{"name":"Aradhana","tagline":"Your Love Story Deserves a Beautiful Invitation.","timezone":"Asia/Colombo","currency":"LKR"}'::jsonb),
  ('contact', '{"email":"hello@aradhana.lk","whatsapp":""}'::jsonb),
  ('features', '{"googleAuth":false,"payhere":false,"emailNotifications":false}'::jsonb),
  ('faq', '[
    {"q":"How do I create an invitation?","a":"Sign up, choose a design, fill in your wedding details step by step, preview, and publish. You will get a link and QR code to share."},
    {"q":"Can guests RSVP without an account?","a":"Yes. Guests open your invitation link and submit their RSVP — no registration needed."},
    {"q":"What currency do you use?","a":"All plans are priced in Sri Lankan Rupees (LKR)."},
    {"q":"Can I edit after publishing?","a":"Yes. You can update details anytime from your dashboard and share the same link."},
    {"q":"Do you support Sinhala and Tamil?","a":"The platform is English-first today, with architecture ready for Sinhala and Tamil invitation messages."}
  ]'::jsonb);

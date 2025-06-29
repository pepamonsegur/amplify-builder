import * as Accordion from '@radix-ui/react-accordion';
import { Icon } from '../design-system/Icons';
import './Accordion.css';

type Faq = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  faqs?: Faq[]; // optional prop
};

const defaultFaqs: Faq[] = [
  {
    question: 'How do I get to the festival?',
    answer: 'You can arrive by bus, train, or rideshare. Check our travel section for tips.'
  },
  {
    question: 'Is re-entry allowed?',
    answer: 'No, re-entry is not permitted once you’re inside the grounds.'
  },
  {
    question: 'Can I bring food and drinks?',
    answer: 'Only sealed water bottles and snacks are allowed. No alcohol.'
  },
  {
    question: 'What’s the bag policy?',
    answer: 'Small bags only. Backpacks and large items are not permitted.'
  },
  {
    question: 'Are there charging stations?',
    answer: 'Yes, we offer charging points in select areas.'
  },
  {
    question: 'Is it family-friendly?',
    answer: 'Yes, with some areas tailored for adults. Parental guidance is advised.'
  }
];

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const finalFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <Accordion.Root
      type="single"
      collapsible
      className="faq-accordion"
      data-event-category="Awareness"
      data-event-action="Interact"
      data-event-label="FAQ Accordion"
    >
      {finalFaqs.map((faq, index) => (
        <Accordion.Item
          value={`item-${index}`}
          key={index}
          className="faq-item"
          data-event-category="Awareness"
          data-event-action="Click"
          data-event-label={`FAQ: ${faq.question}`}
        >
          <Accordion.Trigger className="faq-trigger">
            {faq.question}
            <Icon name="ChevronDownIcon" className="faq-icon" />
          </Accordion.Trigger>
          <Accordion.Content className="faq-content">
            {faq.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

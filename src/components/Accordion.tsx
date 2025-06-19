import * as Accordion from '@radix-ui/react-accordion';
import { Icon } from '../design-system/Icons';
import './Accordion.css';

const faqs = [
  {
    question: 'Who can join TRNSMT?',
    answer: 'Anyone over 16 can join the festival, with valid ID.'
  },
  {
    question: 'When and where is TRNSMT 2025?',
    answer: 'The festival takes place at Glasgow Green from 11–13 August 2025.'
  },
  {
    question: 'Who can join TRNSMT?',
    answer: 'Anyone over 16 can join the festival, with valid ID.'
  },
  {
    question: 'Who can join TRNSMT?',
    answer: 'Anyone over 16 can join the festival, with valid ID.'
  },
  {
    question: 'Who can join TRNSMT?',
    answer: 'Anyone over 16 can join the festival, with valid ID.'
  }
];

export default function FaqAccordion() {
  return (
    <Accordion.Root type="single" collapsible className="faq-accordion">
      {faqs.map((faq, index) => (
        <Accordion.Item value={`item-${index}`} key={index} className="faq-item">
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

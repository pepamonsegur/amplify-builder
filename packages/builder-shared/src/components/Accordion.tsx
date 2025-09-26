import * as Accordion from '@radix-ui/react-accordion';
import { Icon, Button } from '../design-system';
import './Accordion.css';
import { marked } from 'marked';
import { useEffect, useState, useMemo } from 'react';

// Configure marked to properly process links
marked.setOptions({
  breaks: true,
  gfm: true
});

type Faq = {
  question: string;
  answer: string;
  order?: number;
};

type FaqGroup = {
  title: string;
  faqs: Faq[];
  order?: number;
};

type FaqAccordionProps = {
  faqs?: Faq[] | FaqGroup[]; // Support both old and new formats
};

function addTargetBlankToLinks(html: string): string {
  return html.replace(
    /<a([^>]*)>/g,
    (match, attributes) => {
      // Check if target="_blank" is already present
      if (attributes.includes('target="_blank"')) {
        return match;
      }
      // Add target="_blank" and rel="noopener noreferrer" if not present
      return `<a${attributes} target="_blank" rel="noopener noreferrer">`;
    }
  );
}

const defaultFaqs: Faq[] = [
  {
    question: 'How do I get to the festival?',
    answer: 'You can arrive by bus, train, or rideshare. Check our [travel section](https://example.com/travel) for tips.'
  },
  {
    question: 'Is re-entry allowed?',
    answer: 'No, re-entry is not permitted once you\'re inside the grounds.'
  },
  {
    question: 'Can I bring food and drinks?',
    answer: 'Only sealed water bottles and snacks are allowed. No alcohol.'
  },
  {
    question: 'What\'s the bag policy?',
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

// Helper function to check if FAQs are grouped
function isGroupedFaqs(faqs: Faq[] | FaqGroup[]): faqs is FaqGroup[] {
  return faqs.length > 0 && 'title' in faqs[0] && 'faqs' in faqs[0];
}

// Helper function to flatten grouped FAQs for processing
function flattenGroupedFaqs(groupedFaqs: FaqGroup[]): Faq[] {
  return groupedFaqs.flatMap(group => group.faqs);
}

// Helper function to scroll to FAQ section
function scrollToFaqSection(groupTitle: string) {
  const element = document.getElementById(`faq-group-${groupTitle.toLowerCase().replace(/\s+/g, '-')}`);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const finalFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const isGrouped = isGroupedFaqs(finalFaqs);
  
  // For processing markdown, we need all FAQs flattened - memoized to prevent infinite loops
  const allFaqs = useMemo(() => {
    return isGrouped ? flattenGroupedFaqs(finalFaqs) : finalFaqs;
  }, [finalFaqs, isGrouped]);

  const [htmlAnswers, setHtmlAnswers] = useState<string[]>([]);

  useEffect(() => {
    const processMarkdown = () => {
      const rendered = allFaqs.map((faq) => {
        // Simple approach: wrap text between underscores with <i> tags
        let processedText = faq.answer || '';
        
        // Replace _text_ with <i>text</i>
        processedText = processedText.replace(/_([^_]+)_/g, '<i>$1</i>');
        
        // Process markdown for other formatting (links, etc.)
        const raw = marked(processedText) as string;
        const final = addTargetBlankToLinks(raw);
        return final;
      });
      setHtmlAnswers(rendered);
    };
    processMarkdown();
  }, [allFaqs]);

  // If grouped, render with navigation tabs and sections
  if (isGrouped) {
    return (
      <div 
        className="faq-accordion-grouped"
        role="region"
        aria-label="Frequently asked questions"
      >
        {/* Navigation Tabs */}
        <div 
          className="faq-navigation"
          role="navigation"
          aria-label="FAQ categories"
        >
          <div 
            className="faq-nav-tabs"
            role="tablist"
            aria-label="FAQ category navigation"
          >
            {(finalFaqs as FaqGroup[]).map((group, index) => (
              <Button
                key={index}
                variant="secondary"
                size="small"
                onClick={() => scrollToFaqSection(group.title)}
                data-event-category="Awareness"
                data-event-action="Click"
                data-event-label={`FAQ Navigation: ${group.title}`}
                role="tab"
                aria-label={`Navigate to ${group.title} section`}
                aria-describedby={`faq-group-${group.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {group.title}
              </Button>
            ))}
          </div>
        </div>

        {/* FAQ Groups */}
        {(finalFaqs as FaqGroup[]).map((group, groupIndex) => {
          const groupId = `faq-group-${group.title.toLowerCase().replace(/\s+/g, '-')}`;
          
          return (
            <div 
              key={groupIndex} 
              className="faq-group" 
              id={groupId}
              role="region"
              aria-labelledby={`${groupId}-title`}
            >
              <h4 
                id={`${groupId}-title`}
                className="faq-group-title"
              >
                {group.title}
              </h4>
              <Accordion.Root
                type="single"
                collapsible
                className="faq-accordion"
                data-event-category="Awareness"
                data-event-action="Interact"
                data-event-label={`FAQ Group: ${group.title}`}
                aria-label={`${group.title} frequently asked questions`}
              >
                {group.faqs.map((faq, faqIndex) => {
                  const globalIndex = finalFaqs
                    .slice(0, groupIndex)
                    .reduce((acc, g) => acc + g.faqs.length, 0) + faqIndex;
                  
                  return (
                    <Accordion.Item
                      value={`item-${globalIndex}`}
                      key={globalIndex}
                      className="faq-item"
                      data-event-category="Awareness"
                      data-event-action="Click"
                      data-event-label={`FAQ: ${faq.question}`}
                    >
                      <Accordion.Trigger 
                        className="faq-trigger"
                        aria-label={`${faq.question} - click to expand answer`}
                      >
                        <span className="faq-question-text">{faq.question}</span>
                        <Icon 
                          name="ChevronDownIcon" 
                          className="faq-icon" 
                          aria-hidden="true"
                        />
                      </Accordion.Trigger>
                      <Accordion.Content 
                        className="faq-content"
                        aria-label={`Answer to: ${faq.question}`}
                      >
                        <div
                          dangerouslySetInnerHTML={{
                            __html: htmlAnswers[globalIndex] || '',
                          }}
                          role="region"
                          aria-label={`Answer to ${faq.question}`}
                        />
                      </Accordion.Content>
                    </Accordion.Item>
                  );
                })}
              </Accordion.Root>
            </div>
          );
        })}
      </div>
    );
  }

  // Original format - render simple list
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="faq-accordion"
      data-event-category="Awareness"
      data-event-action="Interact"
      data-event-label="FAQ Accordion"
      aria-label="Frequently asked questions"
    >
      {(finalFaqs as Faq[]).map((faq, index) => (
        <Accordion.Item
          value={`item-${index}`}
          key={index}
          className="faq-item"
          data-event-category="Awareness"
          data-event-action="Click"
          data-event-label={`FAQ: ${faq.question}`}
        >
          <Accordion.Trigger 
            className="faq-trigger"
            aria-label={`${faq.question} - click to expand answer`}
          >
            <span className="faq-question-text">{faq.question}</span>
            <Icon 
              name="ChevronDownIcon" 
              className="faq-icon" 
              aria-hidden="true"
            />
          </Accordion.Trigger>
          <Accordion.Content 
            className="faq-content"
            aria-label={`Answer to: ${faq.question}`}
          >
            <div
              dangerouslySetInnerHTML={{
                __html: htmlAnswers[index] || '',
              }}
              role="region"
              aria-label={`Answer to ${faq.question}`}
            />
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

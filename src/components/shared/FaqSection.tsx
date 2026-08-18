'use client';

import { useState } from 'react';

import LayoutWrapper from '@/components/layouts/wrapper/LayoutWrapper';
import { PlusMinusIcon } from '@/components/icons';

import { cn } from '@/utils/cn';

import { faqCategories } from '@/data';

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);

  const activeCategory = faqCategories[activeTab];

  return (
    <section id="faqs" className="bg-neutral-0 py-12 lg:py-37.5">
      <LayoutWrapper>
        <div className="mx-auto flex max-w-174 flex-col items-center gap-8 lg:gap-25">
          <div className="flex flex-col items-center gap-4 lg:gap-6.5">
            <div className="flex items-center gap-2">
              <span className="bg-primary-5 size-2 shrink-0 rounded-full" />
              <p className="text-mobile-passage-p2 lg:text-desktop-passage-p3 text-primary-5 uppercase">
                FAQs
              </p>
            </div>

            <h2 className="text-mobile-heading-h1 lg:text-desktop-heading-h1 font-heading text-primary-10 text-center">
              Insights before you get started
            </h2>
          </div>

          <div className="flex w-full flex-col items-start gap-4">
            <div className="border-gray-5 scrollbar-hidden flex w-full gap-2 overflow-x-auto border-b-2 pb-0.5 lg:gap-9">
              {faqCategories.map((category, index) => (
                <button
                  key={category.label}
                  type="button"
                  onClick={() => {
                    setActiveTab(index);
                    setOpenIndex(0);
                  }}
                  className={cn(
                    'relative shrink-0 p-2 text-center whitespace-nowrap uppercase transition-colors duration-200 lg:p-3',
                    index === 1 ? 'lg:shrink-0' : 'lg:flex-1',
                    index === activeTab
                      ? 'text-primary-5'
                      : 'text-gray-5 hover:text-gray-0',
                  )}
                >
                  <span className="text-mobile-passage-p2 lg:text-desktop-passage-p3-loose">
                    {category.label}
                  </span>
                  {index === activeTab && (
                    <span className="bg-primary-5 absolute -bottom-0.5 left-0 h-0.5 w-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex w-full flex-col items-start">
              {activeCategory.questions.map(({ question, answer }, index) => {
                const isOpen = index === openIndex;
                const isLast = index === activeCategory.questions.length - 1;

                return (
                  <div
                    key={question}
                    className={cn(
                      'border-gray-10 flex w-full flex-col items-start px-4 py-5 lg:px-0 lg:py-8',
                      !isLast && 'border-b',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <p className="text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-black-0 max-w-66.75 lg:max-w-163.5">
                        {question}
                      </p>
                      <PlusMinusIcon
                        isOpen={isOpen}
                        className="text-black-0 size-5 shrink-0 cursor-pointer lg:size-6"
                      />
                    </button>

                    <div
                      className={cn(
                        'grid w-full transition-[grid-template-rows] duration-300 ease-in-out',
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                      )}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={cn(
                            'text-mobile-passage-p2-loose lg:text-desktop-passage-p3-loose text-gray-0 max-w-66.75 pt-2 transition-opacity duration-300 ease-in-out lg:max-w-163.5 lg:pt-2.5',
                            isOpen ? 'opacity-100' : 'opacity-0',
                          )}
                        >
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}

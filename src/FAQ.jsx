import './FAQ.css'
export default function Faq() {
  const faqs = [
    {
      id: 1,
      question: "Do you provide airport pickup?",
      answer: "Yes. We meet you at the arrivals area.",
    },
    {
      id: 2,
      question: "Are your guides multilingual?",
      answer:
        "Yes. Our guides speak Arabic, French and English. If you need another language, let us know before booking",
    },
    {
      id: 3,
      question: "Are the trips suitable for children?",
      answer:
        "Most of our trips are family-friendly. Some hiking and adventure tours have a minimum age, so check with us before booking.",
    },
  ];
  return (
    < div id='faq'>
    <section className='rightSide' >
     <p>Frequently Asked Questions</p>
     <h3>Everything to know before your Morocco trip</h3>
    
       </section>
       <section className='leftSide'>
      {faqs.map((faq) => (
        <details key={faq.id}>
          <summary>{faq.question}</summary>
          <h3>{faq.answer}</h3>
        </details>
      ))}
       </section>
       </div>
  );

}

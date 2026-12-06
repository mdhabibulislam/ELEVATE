import type { CambridgeEdition } from "../types";

/**
 * Cambridge IELTS Academic practice-test books 12-21. Each book contains 4 complete tests.
 * Catalogue metadata only: no test content is bundled. Authentic material enters the app solely through the private import workflow.
 * Checked on 2026-12-05 against Cambridge University Press & Assessment's catalogue (cambridge.org),
 * the Cambridge English shop (shop.cambridge.org) and front-matter PDFs on assets.cambridge.org.
 */
export const cambridgeEditions: CambridgeEdition[] = [
  {
    book: 12,
    year: 2017,
    verified: true,
    catalogueUrl: "https://assets.cambridge.org/97813166/37821/frontmatter/9781316637821_frontmatter.pdf",
    note: "Cambridge IELTS 12 Academic Student's Book with Answers (ISBN 978-1-316-63782-1). Front matter on assets.cambridge.org states 'First published 2017'. The cambridge.org catalogue page for this ISBN returned 404, so the publisher's front-matter PDF is the confirming source. A retailer lists 6 July 2017.",
  },
  {
    book: 13,
    year: 2018,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/cambridge-ielts-13/cambridge-ielts-13-authentic-examination-papers-academic-students-book-answers?format=PB&isbn=9781108450492",
    note: "Cambridge IELTS 13 Academic Student's Book with Answers (ISBN 978-1-108-45049-2). Catalogue: 'Published: June 2018'; front matter: 'First published 2018'.",
  },
  {
    book: 14,
    year: 2019,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-14/ielts-14-authentic-practice-tests-academic-students-book-answers-without-audio?format=PB&isbn=9781108717779",
    note: "IELTS 14 Academic Student's Book with Answers without Audio (ISBN 978-1-108-71777-9). UK and US catalogue pages: 'Published: June 2019'; the India catalogue page shows April 2019. Year is 2019 either way.",
  },
  {
    book: 15,
    year: 2020,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-15/ielts-15-authentic-practice-tests-academic-students-book-answers-audio-resource-bank?format=DO&isbn=9781108781619",
    note: "IELTS 15 Academic Student's Book with Answers with Audio with Resource Bank (ISBN 978-1-108-78161-9). Catalogue: 'Published: July 2020'; front matter: 'First published 2020'.",
  },
  {
    book: 16,
    year: 2021,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-16/ielts-16-academic-students-book-answers-audio-resource-bank?format=DO&isbn=9781108933858",
    note: "IELTS 16 Academic Student's Book with Answers with Audio with Resource Bank (ISBN 978-1-108-93385-8). Catalogue: 'Published: July 2021'; front matter: 'First published 2021'.",
  },
  {
    book: 17,
    year: 2022,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-17/ielts-17-academic-students-book-answers-audio-resource-bank?format=DO&isbn=9781108933810",
    note: "IELTS 17 Academic Student's Book with Answers with Audio with Resource Bank (ISBN 978-1-108-93381-0). Catalogue: 'Published: July 2022'.",
  },
  {
    book: 18,
    year: 2023,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-18/ielts-18-authentic-practice-tests-academic-students-book-answers-audio-resource-bank?format=DO&isbn=9781009275187",
    note: "IELTS 18 Academic Student's Book with Answers with Audio with Resource Bank (ISBN 978-1-009-27518-7). Catalogue: 'Published: July 2023'.",
  },
  {
    book: 19,
    year: 2024,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-19/ielts-19-academic-students-book-answers-audio-resource-bank?format=DO&isbn=9781009454735",
    note: "IELTS 19 Academic Student's Book with Answers with Audio with Resource Bank (ISBN 978-1-009-45473-5). Catalogue: 'Published: July 2024'; the Cambridge English shop lists a release date of 03 June 2024; copyright page: 'First published 2024'.",
  },
  {
    book: 20,
    year: 2025,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-20-practice-test/ielts-20-practice-test-academic-students-book-answers-digital-pack?format=DO&isbn=9781009814904",
    note: "Exists. Title changed from the earlier pattern: 'IELTS 20 Practice Test Academic Student's Book with Answers with Digital Pack' (ISBN 978-1-009-81490-4). Catalogue: 'Published: July 2025'; the Cambridge English shop (https://shop.cambridge.org/english/product/2700250101) lists 17 July 2025 and four complete examination papers.",
  },
  {
    book: 21,
    year: 2026,
    verified: true,
    catalogueUrl:
      "https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-21-practice-tests/ielts-21-practice-tests-academic-students-book-answers-digital-pack?format=DO&isbn=9781009826723",
    note: "Exists. Titled 'IELTS 21 Practice Tests Academic Student's Book with Answers with Digital Pack' (ISBN 978-1-009-82672-3). Catalogue: 'Published: July 2026'; the Cambridge English shop (https://shop.cambridge.org/english/product/2700255600) lists 16 July 2026 and four complete examination papers.",
  },
];

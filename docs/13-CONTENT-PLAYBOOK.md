# Aakrin Blog Content & SEO Playbook

Instructions for AI coding agents and anyone creating or updating Aakrin blog pages.

> Supplied by the Aakrin team on 2026-12-09. Implementation notes for this repository are at the end (section 18).

**Purpose:** This document defines Aakrin's editorial strategy, content standards, SEO requirements, page structure, and publishing workflow. Follow it whenever creating, editing, reviewing, or implementing blog content and blog pages for Aakrin.

**Business context:** Aakrin is a Salesforce engineering company serving Salesforce consulting partners and businesses. Its content should demonstrate practical Salesforce engineering expertise, help decision-makers understand technical and delivery challenges, build topical authority, and create relevant paths to Aakrin's services.

**Primary objective:** Generate qualified business interest and build durable search visibility—not simply maximize page views or publish a high volume of articles.

## 1. Core principles

1. Start with the reader's problem and search intent. Every article must satisfy a real question, need, or decision that the intended reader has.
2. Prioritize usefulness over keyword repetition. Use target keywords naturally. Never write awkward sentences just to insert keywords.
3. Create genuinely differentiated content. An article should add useful explanations, examples, implementation detail, expert insight, original analysis, or a clearer structure than competing results.
4. Build topical authority. Publish connected groups of content around Aakrin's service areas instead of unrelated articles chosen only because they have search volume.
5. Connect content to business outcomes. Relevant educational and comparison articles should guide readers naturally towards related Aakrin service pages or useful next steps.
6. Write for people first, while making the content easy for search engines and AI assistants to understand.
7. Do not invent expertise, results, customer stories, statistics, quotes, certifications, or implementation experience. If evidence is unavailable, omit the claim, qualify it, or flag it for review.
8. Do not assume every article needs the same length or exact structure. Let the topic, intent, competing results, and information required determine the depth.
9. Do not publish thin, repetitive, generic AI-generated articles. A smaller number of excellent articles is preferable to a large number of low-value pages.
10. Treat SEO as an ongoing process. Monitor performance, improve pages that have potential, and update content when facts or products change.

## 2. Aakrin's four content pillars

Organize the blog around these four editorial pillars. Each article should have one primary pillar and may have relevant secondary tags.

### Pillar 1: Salesforce Engineering

Purpose: Demonstrate Aakrin's practical Salesforce development and engineering knowledge.

Potential topics:

- Salesforce development best practices
- Apex development guides and common pitfalls
- Lightning Web Components (LWC)
- Salesforce customization and configuration
- Salesforce integration architecture
- API integrations and data synchronization
- Salesforce performance, scalability, and maintainability
- Testing, deployment, release management, and code quality
- Salesforce technical debt and modernization
- Common Salesforce implementation and development challenges

Potential audience:

- Salesforce consulting partners
- CTOs, CIOs, and technical leaders
- Salesforce architects and administrators
- Engineering and delivery managers
- Businesses maintaining or extending Salesforce environments

### Pillar 2: Agentforce and AI

Purpose: Establish Aakrin's knowledge of Salesforce's AI ecosystem and practical AI implementation.

Potential topics:

- Salesforce Agentforce implementation
- What Agentforce is and how it works
- Agentforce architecture and components
- Agentforce use cases by business function
- Agentforce vs. Einstein Bots or other relevant automation approaches
- Agent configuration, testing, governance, and monitoring
- Salesforce AI integrations
- Data readiness and grounding for AI agents
- Security, permissions, guardrails, and responsible deployment
- Practical challenges when introducing AI agents into business workflows

Accuracy requirement: Salesforce AI products and capabilities change quickly. Verify current product names, availability, licensing, features, and technical behavior against current authoritative documentation before publishing. Do not present roadmap items or preview features as generally available.

### Pillar 3: Salesforce Data Cloud

Purpose: Explain how organizations can connect, prepare, unify, and activate business data in Salesforce environments.

Potential topics:

- Salesforce Data Cloud architecture
- Data ingestion and integration strategies
- Identity resolution and unified customer profiles
- Data modeling and data mapping
- Data quality, governance, and access controls
- Data Cloud implementation challenges
- Data Cloud use cases
- Data Cloud and Agentforce relationships
- Data activation and downstream integrations
- Data Cloud vs. other data platform approaches, where a fair comparison is possible

Accuracy requirement: Verify current Salesforce terminology and product capabilities. Avoid treating older and newer product names as interchangeable without explaining the relevant naming or product history.

### Pillar 4: Salesforce Consulting and Delivery

Purpose: Help consulting partners and business decision-makers make better decisions about Salesforce delivery, team capacity, implementation partners, and project execution.

Potential topics:

- Onshore vs. offshore Salesforce development
- Scaling Salesforce engineering capacity
- Choosing a Salesforce implementation or development partner
- Working with Salesforce consulting partners
- Salesforce project delivery models
- Estimation, planning, and scope management
- Quality assurance and release processes
- Managing complex Salesforce projects
- Common delivery risks and how to reduce them
- Extending an existing Salesforce team
- Partner collaboration and delivery challenges

Editorial angle: Address real operational and delivery questions. Avoid generic outsourcing articles that could apply to any software company without meaningful Salesforce-specific insight.

## 3. Audience and editorial positioning

Write for the people Aakrin wants to reach, not for an abstract SEO audience.

Relevant audiences include:

- Salesforce consulting and implementation partners
- Business leaders responsible for Salesforce outcomes
- Founders and executives
- CTOs, CIOs, and technology leaders
- Salesforce architects, developers, and administrators
- Sales, operations, and delivery leaders at consulting firms

Use language appropriate to the intended reader:

- Technical articles can include architecture, integrations, APIs, Apex, LWC, data models, testing, and deployment detail.
- Business-facing articles should explain business impact, trade-offs, risks, timelines, and decision criteria.
- Partner and delivery articles should address capacity, collaboration, delivery quality, resourcing, and project execution.

Do not force every article to address every audience. Define the primary reader before drafting.

Aakrin's content should sound like it comes from a capable Salesforce engineering company: practical, technically informed, clear, balanced, and commercially aware. Avoid exaggerated marketing language and unsupported claims such as “industry-leading,” “best-in-class,” or “guaranteed results.”

## 4. Keyword research and search intent

Do not begin by writing an article around a topic merely because it sounds interesting. First determine whether and how the intended audience searches for it.

### 4.1 Keyword evaluation: the keyword sweet spot

Evaluate potential keywords using four dimensions:

1. Demand: Is there evidence that people search for this topic? Consider search volume and real audience interest. A low-volume keyword may still be valuable if it is highly relevant to Aakrin's services.
2. Business fit: Is the topic relevant to Aakrin, its audience, and its service offerings? Where does it fit in the reader's journey?
3. Search intent: What does the searcher expect to find? Can the proposed page satisfy that expectation?
4. Keyword difficulty / competitiveness: Can Aakrin realistically compete for this query given the current website's authority and the quality of existing results?

Do not choose keywords based on search volume alone. Relevance and the possibility of attracting qualified prospects matter.

### 4.2 Four common intent types

- Informational: The reader wants to understand or learn something. Example: “What is Salesforce Data Cloud?”
- Commercial investigation: The reader is comparing approaches, products, vendors, or options. Example: “Salesforce Agentforce vs. Einstein Bots.”
- Transactional: The reader is ready to take action or engage a provider. Example: “Salesforce Agentforce implementation services.”
- Navigational / branded: The reader is looking for a particular company, product, or website.

### 4.3 Validate intent from the search results

For each primary keyword:

1. Search the keyword in Google.
2. Review the first page of results, especially the top five relevant organic results.
3. Identify what page types rank: educational articles, comparison pages, service pages, product pages, videos, tools, or other formats.
4. Identify the apparent intent and the questions those pages answer.
5. Match the page type and intent. Do not try to rank a blog post when Google is clearly rewarding service pages, or vice versa, without a sound reason.
6. Note whether AI Overviews, People Also Ask, videos, local results, or other SERP features appear where relevant.

The search results are evidence of what Google currently considers useful for that query. They are not a command to copy competitors.

### 4.4 Long-tail keywords

For a newer or less authoritative site, specific long-tail queries can be more achievable and often have clearer intent. Build relevance and authority around focused topics before pursuing broad, highly competitive terms.

### 4.5 Keyword mapping

Each article should have:

- One primary keyword or clearly defined primary query.
- A set of closely related secondary terms and questions.
- A defined search intent.
- A defined target audience.
- A relevant content pillar.
- A relevant service page or business outcome, where applicable.

Do not create separate pages for minor keyword variations if they satisfy the same intent and would result in near-duplicate content. Group closely related queries when one strong page can satisfy them.

## 5. Topic clusters and content prioritization

Aakrin should build topical clusters connected to its important service pages.

### 5.1 Prioritize money pages first

Before investing heavily in informational blog content, ensure the relevant service pages exist and clearly explain:

- What Aakrin offers
- Who the service is for
- Which problems it addresses
- What capabilities or delivery approach are relevant
- How a potential customer can take the next step

Money pages may include service, capability, solution, feature, or contact/conversion pages. They are not blog posts.

### 5.2 Build one connected cluster at a time

For each relevant service area:

1. Identify the core service or money page.
2. Select a focused topic cluster connected to that service.
3. Create content for different stages of the reader's journey.
4. Link related articles to one another where useful.
5. Link supporting articles to the relevant service page naturally.
6. Complete a meaningful cluster before scattering effort across unrelated topics.

Example cluster: Agentforce

- Money page: Salesforce Agentforce services / implementation capability page
- Informational: What is Salesforce Agentforce?
- Informational: How does Agentforce work?
- Technical: Salesforce Agentforce architecture explained
- Practical: Salesforce Agentforce implementation steps
- Commercial: Agentforce implementation considerations when selecting a partner
- Comparison: Agentforce vs. traditional Salesforce automation approaches
- Practical: Common Agentforce implementation challenges and how to address them

This is an illustrative cluster. Validate each topic's search demand, intent, relevance, and existing coverage before creating it.

### 5.3 Funnel coverage

- Top of funnel: Educational content for people learning about a problem or concept.
- Middle of funnel: Comparisons, approaches, implementation considerations, and evaluation guides.
- Bottom of funnel: Service pages and content that helps a buyer choose a provider or take action.

A useful article should have a logical next step, but not every educational article should become a sales pitch. Keep calls to action proportionate to the reader's intent.

## 6. Research before writing

For every new article, research the current search landscape before drafting.

### 6.1 Competitor review

Review the top five relevant ranking pages for the target query. Record:

- Topics and subtopics they cover
- Questions they answer
- Their structure and format
- Approximate depth and length
- Examples, visuals, data, and references they use
- What they explain particularly well
- What is missing, unclear, outdated, shallow, or unsupported
- How they differentiate their content

Use competitor length as context, not as a word-count target. Do not pad an article simply to exceed a competitor's length.

### 6.2 Find a meaningful content gap

Aakrin's article should add value through one or more of:

- A clearer explanation
- More useful technical detail
- A practical implementation sequence
- Trade-offs and decision criteria
- Common failure modes and ways to address them
- A real example that can be substantiated
- A diagram, architecture explanation, checklist, or comparison table
- Expert input or original analysis
- Better coverage of an unanswered reader question

Do not manufacture a “content gap” just to claim differentiation.

### 6.3 Source quality and factual accuracy

For technical or time-sensitive subjects:

- Prefer official Salesforce documentation and release notes for Salesforce product behavior.
- Use primary sources, standards, reputable technical documentation, and credible research for other factual claims.
- Cite sources close to the claims they support, using the site's supported citation/link presentation.
- Check publication dates and whether information remains current.
- Distinguish fact, opinion, recommendation, and estimate.
- Never invent citations, URLs, statistics, customer names, quotes, benchmarks, or case studies.
- If a claim cannot be verified, remove it or flag it for human review.

Do not copy competitor wording. Research should inform the article, not become a paraphrase of one source.

## 7. Article structure and writing format

There is no single mandatory outline for every topic. The outline must match the query and page type. Use the following as a flexible structure for substantial educational or technical guides.

### 7.1 Recommended article structure

1. SEO title: Clear, compelling, accurate, and aligned with the primary query.
2. H1: One clear main page heading that describes the article.
3. Opening answer / introduction: Explain the subject and answer the main question early. Tell readers what the article will help them understand.
4. Table of contents: Include when the article is long enough that navigation materially helps.
5. Main H2 sections: Cover the main dimensions of the subject in a logical sequence.
6. H3 subsections: Break complex H2 sections into understandable parts.
7. Practical examples: Use realistic scenarios, technical examples, or implementation considerations where useful and supportable.
8. Comparison tables or lists: Use when they genuinely make information easier to compare or scan.
9. Challenges, risks, or limitations: Explain relevant trade-offs rather than presenting only benefits.
10. Best practices or recommendations: Give useful, actionable guidance.
11. FAQs: Include relevant unanswered questions when they add value. Do not add generic FAQs merely to insert keywords.
12. Conclusion: Summarize the main takeaways without repeating the entire article.
13. Relevant CTA: Offer a logical next step connected to the article and Aakrin's capabilities.

### 7.2 Heading hierarchy

- Use one clear H1 for the article's main title.
- Use H2 for major sections.
- Use H3 for subsections within an H2.
- Use H4 only when genuinely needed for nested detail.
- Do not choose heading levels for visual styling. Use CSS for appearance.
- Do not skip heading levels simply to obtain a desired font size.
- Headings should describe the section that follows.
- Use relevant terms naturally, not in every heading.

The page's H1 may be similar to the SEO title, but the title tag and H1 do not have to be identical if a small difference improves clarity. Keep them aligned in meaning.

### 7.3 Paragraphs and readability

- Keep paragraphs focused on one main idea.
- Prefer concise paragraphs, especially for web reading.
- Explain technical terms when first introduced if the intended reader may not know them.
- Use bullets for groups of related points.
- Use numbered lists for ordered procedures or steps.
- Use tables for genuine comparisons or structured information.
- Use code blocks only for useful, valid technical examples.
- Avoid walls of text, repetitive introductions, filler conclusions, and unnecessary jargon.
- Do not turn every sentence into a separate paragraph.
- Avoid excessive bolding and decorative formatting.

### 7.4 Answer the question early

When the article targets a clear question, provide a concise, accurate answer near the beginning. Then expand with context, reasoning, examples, caveats, and implementation detail.

Do not bury the answer under a long company introduction or generic statements about digital transformation.

### 7.5 Content depth and length

There is no universal ideal word count.

Determine depth by:

- The search intent
- The complexity of the subject
- The questions readers need answered
- The depth of useful competing pages
- The amount of unique information Aakrin can credibly provide

A short article is acceptable when it fully satisfies a narrow query. A detailed guide is appropriate when the topic requires it. Do not add filler to reach a target length.

## 8. Originality, expertise, and responsible AI use

AI tools may assist with:

- Brainstorming topics and questions
- Grouping keywords and clustering related queries
- Reviewing search results and identifying coverage gaps
- Creating a first outline
- Improving clarity and sentence flow
- Drafting basic explanations for subsequent expert review
- Checking consistency and suggesting internal links
- Creating editorial checklists

AI must not be treated as the source of truth for product capabilities, statistics, quotations, customer outcomes, or technical instructions.

### 8.1 Required human-value layer

Before publication, add genuine value that generic AI content is unlikely to provide:

- Aakrin's verified engineering knowledge
- Practical implementation considerations
- Real technical examples that have been reviewed
- Expert opinions attributed to the correct person
- Original diagrams or explanations
- Real customer stories only where approved and substantiated
- Lessons from actual projects only where Aakrin has permission and evidence to share
- Clear trade-offs, limitations, and recommendations

If no proprietary experience is available for a topic, create value through careful research, clear synthesis, useful examples labeled as illustrative, and transparent sourcing. Do not pretend an illustrative scenario is a real Aakrin project.

### 8.2 AI content quality rules

- Never publish an unreviewed AI draft.
- Do not fabricate first-person experience (“we implemented,” “we observed,” “our clients achieved”) unless the statement is verified and approved.
- Do not create fake case studies, testimonials, expert quotes, statistics, or citations.
- Avoid generic openings such as “In today's rapidly evolving digital landscape.”
- Avoid repetitive keyword-heavy sentences.
- Avoid rewriting the same article with minor wording changes for multiple keywords.
- Check technical claims and code examples.
- Make sure the final article is useful even if the reader never contacts Aakrin.

## 9. On-page SEO requirements

Apply these checks to every blog page.

### 9.1 Title tag

- Include the primary topic or keyword naturally.
- Make it accurate and compelling.
- Put the important wording early when it reads naturally.
- Aim for roughly 50–60 characters as a practical display guideline, not a strict ranking rule.
- Avoid keyword stuffing and duplicate titles across pages.

### 9.2 Meta description

- Write a unique description for each article.
- Summarize what the reader will get.
- Include the primary topic naturally.
- Make it compelling and accurate.
- Around 150–160 characters can be a useful drafting guideline, but search engines may rewrite or truncate snippets.
- Do not treat the meta description as a direct ranking factor; it can influence how attractive the result is to click.

### 9.3 URL slug

- Use a short, readable, descriptive slug.
- Include the core topic when natural.
- Use lowercase words separated by hyphens.
- Avoid dates, random IDs, unnecessary stop words, and keyword repetition.
- Keep existing published URLs stable unless there is a clear reason to change them. If a URL changes, implement an appropriate permanent redirect and update internal links and sitemap references.

### 9.4 Headings

- One H1 per article page.
- Logical H2/H3 structure.
- Use descriptive headings that accurately represent the content.
- Include relevant keyword variants only where natural.
- Do not use headings as a place to dump keyword lists.

### 9.5 Internal links

Internal linking is a priority, not an optional afterthought.

For every article:

- Link to the most relevant Aakrin service or capability page where appropriate.
- Link to related articles in the same topic cluster.
- Add contextual links within the article body, not only in a generic “related posts” block.
- Use descriptive anchor text that tells the reader what the destination contains.
- Link only where the destination is genuinely relevant.
- Avoid excessive links and repetitive exact-match anchor text.
- Check that links work and do not lead to redirects or 404 pages.
- Where relevant, add links from existing articles back to the new article so it is discoverable.

Do not invent destination URLs. Inspect the actual site's routes or content inventory before adding links.

### 9.6 Images and other media

- Use images that explain, demonstrate, or add context.
- Prefer original diagrams, architecture visuals, screenshots approved for publication, and useful illustrations over decorative stock images.
- Use descriptive filenames.
- Write accurate alt text that describes the meaningful content or function of the image.
- Use empty alt text for purely decorative images where appropriate.
- Do not stuff keywords into alt text.
- Compress images and use modern formats such as WebP or AVIF where supported.
- Set appropriate dimensions or aspect ratios to reduce layout shift.
- Ensure images are responsive and do not harm page performance.
- Verify rights and permissions for images, logos, screenshots, and diagrams.

### 9.7 External references

- Link to authoritative sources when they support claims or help readers continue learning.
- Use descriptive link text.
- Do not cite a source that does not support the claim.
- Do not fabricate external links.
- For current Salesforce behavior, prefer the relevant official Salesforce documentation or release notes.

## 10. SEO for AI search and answer engines

The same fundamentals that make content useful and understandable in traditional search can also help AI assistants interpret and reference it. Do not treat “AI SEO” as a reason to abandon standard SEO.

To improve the chance that content is understood and cited by AI-powered search experiences:

1. Publish accurate, comprehensive content that directly addresses real questions.
2. Use descriptive headings and a logical hierarchy.
3. Put clear answers near the relevant question, then explain them in depth.
4. Define important terms and use consistent product terminology.
5. Include useful facts, examples, comparisons, and implementation detail.
6. Cite authoritative sources for factual and time-sensitive claims.
7. Build connected topic clusters so the site's coverage is clear.
8. Earn legitimate mentions and links from relevant, reputable websites.
9. Keep important article content accessible in crawlable page HTML.
10. Maintain accurate business, author, and organization information across the site.

Do not:

- Add unnatural “AI keywords” or repetitive question blocks.
- Claim that a particular format guarantees citation by ChatGPT, Gemini, Perplexity, or Google AI Overviews.
- Create pages solely to manipulate AI answers.
- Assume that AI visibility can be measured completely or reliably through ordinary Google Search Console reporting.

Where practical, periodically test relevant questions in major AI assistants and record whether Aakrin or its content is referenced. Treat this as qualitative monitoring, not a complete traffic measurement system.

## 11. Technical implementation requirements for the blog

These requirements apply when the coding agent creates or modifies the blog system or individual blog pages. Follow the existing repository architecture and conventions; do not introduce a new framework or dependency without a clear need.

### 11.1 Crawlable article content

- Ensure the full article content is rendered in the initial HTML through the framework's server-rendering or static-generation approach.
- Do not rely on client-side JavaScript fetching after page load as the only way to expose the article body.
- Ensure each article has a stable, publicly accessible URL.
- Avoid accidental noindex directives on pages intended for search.
- Ensure canonical URLs point to the correct preferred URL.
- Avoid duplicate routes and duplicate article content.

### 11.2 Metadata

Every article should support unique:

- HTML title tag
- Meta description
- Canonical URL
- Open Graph title, description, and image where applicable
- Social sharing metadata where supported

Do not use one generic title or description for every article.

### 11.3 Structured data

Where appropriate, implement valid structured data such as:

- Article or BlogPosting for article content
- BreadcrumbList for navigational breadcrumbs
- Organization for the company, preferably implemented consistently at the site level

Requirements:

- Structured data must match visible page content.
- Use accurate author, publisher, headline, image, and date values.
- Do not invent reviews, ratings, author credentials, or other unsupported properties.
- Avoid duplicate or conflicting schema markup.
- Validate structured data before release.
- Do not promise rich results; eligibility and display are controlled by search engines.

FAQ content may be useful to readers, but do not add FAQ structured data merely to chase a rich result. Follow current search-engine eligibility guidance.

### 11.4 Sitemap and robots

- Ensure published, indexable blog URLs appear in the XML sitemap.
- Exclude drafts, private pages, and non-canonical duplicate URLs.
- Keep sitemap URLs absolute and canonical.
- Ensure robots rules do not block important article pages or their required resources.
- Update sitemap generation when new articles are published.
- Do not assume that sitemap inclusion guarantees indexing.

### 11.5 Performance and accessibility

- Use semantic HTML.
- Ensure heading order is meaningful.
- Ensure links have understandable text.
- Ensure images have appropriate alt handling.
- Ensure the page works on mobile and desktop.
- Avoid unnecessary client-side JavaScript.
- Optimize images and fonts.
- Avoid layout shifts and slow-loading article content.
- Ensure the table of contents and other interactive elements are keyboard accessible.

### 11.6 Blog content model

If the repository uses a CMS, Markdown, MDX, or a structured content source, preserve the existing pattern. Do not migrate content systems without approval.

Each article should ideally have fields equivalent to:

- title
- slug
- excerpt or description
- metaTitle
- metaDescription
- primaryKeyword
- secondaryKeywords
- pillar
- intent
- author (only if real and approved)
- publishedAt
- updatedAt (when genuinely updated)
- featuredImage
- featuredImageAlt
- content
- relatedArticles (only valid existing article references)
- relatedServices (only valid existing service references)
- draft or publication status

Adapt names to the current codebase. Do not add unused fields or duplicate metadata sources.

## 12. Calls to action and conversion

The article should help the reader first. Add a relevant next step where it makes sense.

Examples:

- An Agentforce implementation guide can link to Aakrin's relevant Agentforce or Salesforce AI capability page.
- An Apex or integration article can link to the relevant Salesforce engineering capability.
- A delivery or partner article can link to Aakrin's consulting-partner or engineering support offering.

CTA rules:

- Keep the CTA related to the article.
- Explain the value of the next step.
- Avoid interrupting every section with sales messages.
- Do not imply Aakrin provides a service unless that service is actually offered and represented on the site.
- Use the actual existing contact or service route. Never invent a URL.
- Educational articles can use a light CTA; commercial-intent pages can use a stronger CTA.

## 13. Updating existing articles

Before creating a new article, check whether Aakrin already has a page that addresses the same query.

If a relevant page exists:

1. Review its current content and search performance if data is available.
2. Check whether the page satisfies the current search intent.
3. Identify missing or outdated sections.
4. Improve the existing page when that is better than creating a competing page.
5. Preserve the URL where possible.
6. Update the visible “last updated” date only when a meaningful update has been made.
7. Recheck internal links, metadata, canonical URL, and sitemap inclusion.

Avoid publishing multiple Aakrin pages that compete for the same search intent without a clear content strategy.

## 14. Publishing workflow and definition of done

Follow this workflow for every new article.

### Stage 1: Brief

- Select one of the four Aakrin content pillars.
- Define the target reader.
- Define the reader's problem or question.
- Identify the primary keyword and related queries.
- Define search intent.
- Identify the related service or business outcome.

### Stage 2: SERP and source research

- Review the top five relevant search results.
- Identify the format and topics expected by the searcher.
- Record competitor strengths and content gaps.
- Verify technical and factual claims against authoritative sources.

### Stage 3: Outline

- Prepare H1, H2, and H3 headings.
- Put the main answer early.
- Include relevant examples, comparisons, steps, or visuals.
- Plan internal links and a suitable CTA.
- Ensure the outline is not simply a copy of a competitor's structure.

### Stage 4: Draft

- Write clearly and accurately.
- Cover the subject to the depth it requires.
- Add verified expertise and useful examples.
- Cite sources for claims that need support.
- Avoid filler, invented claims, and keyword stuffing.

### Stage 5: SEO and editorial review

- Review title, description, slug, headings, and canonical.
- Check internal and external links.
- Check images, filenames, alt text, and compression.
- Check factual accuracy, spelling, grammar, and readability.
- Check that the article is differentiated and useful.
- Confirm that the CTA and service references are accurate.

### Stage 6: Technical review and publication

- Confirm server-rendered or statically generated article content.
- Confirm metadata and structured data.
- Confirm indexability and canonical behavior.
- Confirm sitemap inclusion.
- Test responsive layout and accessibility.
- Check for broken links and rendering issues.
- Publish only after required human review.

### Definition of done

An article is ready to publish only when:

- Its audience, intent, pillar, and primary query are clear.
- It satisfies the searcher's intent.
- It offers meaningful value beyond generic summaries.
- Its factual and technical claims are checked.
- It has a clear, logical heading structure.
- Metadata and URL are correct.
- Relevant internal links are present.
- Images are optimized and have appropriate alt text.
- The CTA is relevant and accurate.
- The page is crawlable, indexable when intended, and included in the sitemap.
- The page renders correctly on mobile and desktop.
- No unsupported claims, fake citations, or placeholder content remain.

## 15. Content quality review checklist

Use this checklist before approving an article:

- [ ] Is this topic relevant to Aakrin's business and target audience?
- [ ] Is the intended reader clearly identified?
- [ ] Does the article match the actual search intent?
- [ ] Have the top five relevant results been reviewed?
- [ ] Does the article answer the main question early?
- [ ] Does it cover the topic sufficiently without filler?
- [ ] Does it add useful detail, insight, examples, or clarity?
- [ ] Are all technical and factual claims accurate and current?
- [ ] Are statistics, quotes, and external claims properly sourced?
- [ ] Have unsupported customer claims and fabricated experience been removed?
- [ ] Is the H1/H2/H3 structure logical?
- [ ] Are paragraphs, lists, and tables easy to scan?
- [ ] Are keywords used naturally?
- [ ] Are relevant internal links included?
- [ ] Are images useful, optimized, and accurately described?
- [ ] Are the title tag, meta description, slug, and canonical correct?
- [ ] Is structured data accurate and consistent with visible content?
- [ ] Is the article included in the sitemap and allowed to be indexed?
- [ ] Is the CTA relevant and non-intrusive?
- [ ] Does the article sound like a credible engineering company rather than generic AI marketing copy?

## 16. Rules for the coding agent

When asked to create, edit, or implement a blog:

1. Inspect the existing repository first. Identify the framework, routing, blog content source, components, styling conventions, metadata approach, sitemap generation, and current article patterns.
2. Preserve the current architecture. Do not replace working systems or introduce unnecessary dependencies.
3. Inspect existing Aakrin pages and services. Use real route names and actual service descriptions for internal links and CTAs.
4. Check for existing content overlap. Do not create a duplicate article when an existing page should be improved.
5. Follow this playbook. Apply the research, intent, outline, content, on-page, and technical requirements.
6. Do not fabricate missing information. If keyword data, subject-matter expertise, a source, an author, or a business claim is missing, flag it rather than inventing it.
7. Separate editorial work from code changes. Do not silently change site-wide design, navigation, URL conventions, or unrelated components while creating an article.
8. Use semantic and accessible components. Keep the article readable and responsive.
9. Verify the implementation. Run the relevant checks available in the project, inspect the rendered page, and report any remaining issues.
10. Report what was changed. Include the article route, metadata, pillar, primary keyword, internal links added, structured data changes, sitemap/indexability checks, and any assumptions or human-review items.

If the agent cannot access live search results or keyword metrics, it must not pretend that SERP research or keyword validation has been completed. It should clearly label those steps as pending human research.

## 17. Important distinction: strategy vs. guarantees

This playbook is a content and implementation standard, not a promise of rankings or AI citations.

- Following these practices does not guarantee indexing, ranking, traffic, leads, rich results, or AI citations.
- Search engines determine crawling, indexing, ranking, and result presentation.
- Search intent and competing results can change over time.
- Search volume and keyword difficulty estimates vary by tool and market.
- A technically correct page can still fail to rank if it does not satisfy users or compete effectively.
- Content should be reviewed and updated when Salesforce products, technical guidance, or market conditions change.

**The guiding principle:** Find what Aakrin's target audience is trying to understand or achieve. Create the most useful, accurate, and differentiated page Aakrin can credibly produce. Connect it to the relevant topic cluster and service offering. Make it easy for people, search engines, and AI systems to understand.

## 18. Implementation in this repository

How the playbook maps onto this codebase (added 2026-12-09 with the first article):

- **Route:** articles live at `/insights/<slug>/` (docs/05 names the section "Insights"); the listing is `/insights/`. Neither is in the main navigation until the first article is live.
- **Content source:** structured TypeScript in `src/content/insights.ts`, matching the rest of `src/content`. Each article is a list of blocks (`h2` with an id for the table of contents, `h3`, `p`, `ul`/`ol`, `table`, `note`); links inside text use the same `Inline` format as the rest of the site. No Markdown/MDX dependency.
- **Fields:** title (H1), slug, excerpt (opening answer), metaTitle, metaDescription, primaryKeyword, secondaryKeywords, pillar, intent, audience, publishedAt, updatedAt, content, sources, reviewItems (editorial, never rendered), status. No author field: articles are published as the organization until a real, approved author is named. No featured image yet: the default social image is used.
- **Drafts:** `status: "unconfirmed"` = draft. Drafts render only on non-indexed builds (ALLOW_INDEXING=false: local and preview), with a draft banner and noindex, and never appear in the sitemap or llms.txt. Set `status: "confirmed"` and the real `publishedAt` after human review.
- **Structured data:** BlogPosting (author and publisher = the Organization node) and BreadcrumbList. No FAQPage markup on articles (§11.3).
- **Sitemap and llms.txt:** live articles are added automatically, with `/insights/` once at least one article is live.

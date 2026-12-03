# Emmet-инструкции для страниц сайта (Задание 2.3.3)

Ниже для каждой страницы многостраничного сайта о Таганроге приведена одна комбинированная инструкция **Emmet**, отражающая семантическую иерархию HTML-разметки, классы и идентификаторы.

---

## 1. Главная страница (`index.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>(div>time)+(div>data)^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section#hero.editorial-flow>(div>span.hero-kicker+h1+p.lead-paragraph+p+dl.hero-facts>(div>dt+dd)*3+blockquote.quick-quote>q+cite)+figure.hero-figure>(picture>source+img)+span.figure-tag+figcaption>span*2)+(section.gallery-section>(.section-head>(div>h2#gallery-heading+p)+span.section-index)+.gallery-grid>(figure>(.photo-wrap>img)+figcaption>strong)*7)+(section.news-section>(.section-head>(div>h2#news-heading+p)+span.section-index)+.news-grid>(article.news-card>(div>(.news-meta>time+span.news-rubric)+h3+p)+details>summary+p)*3)^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^noscript+script
```

## 2. О разработчике (`about.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section.developer-bio>img.dev-portrait+h2#bio-heading+p*3+aside.bio-aside>dl>(div>dt+dd)*4)+(section.skills-section>h2#skills-heading+p+.skills-chart>(.skill-row>span.skill-name+(.skill-track>.skill-fill)+span.skill-percent)*6+.meters-grid>(.meter-card>label+progress)+(.meter-card>label+meter))^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

## 3. История города (`history.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section.history-table-section>h2#chronicle-heading+p+(.table-wrapper>table.history-table>caption+(colgroup>col*3)+(thead>tr>th*3)+(tbody>(tr>td*3)*12)+(tfoot>tr>td))+hr+h3+ol>li*4)^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

## 4. Инфраструктура (`infrastructure.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section.infra-grid>(div>h2#geo-heading+p*2+h3+p+ul.districts-list>(li>strong)*4)+(.map-frame>iframe+.map-caption>span+a))+(section.transport-section>h2#transport-heading+p+.transport-layout>(figure>img+figcaption)+(.transport-cards>(article>h3+p)*3))^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

## 5. Культура и искусство (`culture.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section.culture-venues>h2#venues-heading+p+.venues-grid>(article.venue-card>img+span.venue-type+h3+p)*4)+(section.culture-figures>h2#figures-heading+p+.figures-grid>(article>span.years+h3+p)*6+aside.audio-box>h4+p+audio>source)^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

## 6. Обратная связь (`contact.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section.contact-section>(form#contact-form>h2#form-heading+(fieldset>legend+(.form-group>label+input+span.field-hint)*2+(.form-group>label+input+datalist>option*5))+(fieldset>legend+(.form-group>label+select>optgroup*2>option*2)+(.form-group>label+textarea+span.field-hint)+(.checkbox-group>input+label))+(.form-actions>button*3)+output#form-status)+aside.contact-info>h3#contacts-heading+address+hr+h4+p)^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

## 7. Усложнённое задание — South Park на чистом CSS (`southpark.html`)

```emmet
html:5>body#top>a.skip-link+header.site-header>.header-inner>(a.brand>span.brand-title+span.brand-subtitle)+.header-meta>div*2^^nav.site-nav>.nav-inner>ul>li*7>a^^^main#main-content>(section.page-intro>.breadcrumbs+h1+p)+(section#southpark-scene>h2#sp-heading+p+(.sp-stage>.sp-mountain.m-left+.sp-mountain.m-mid+.sp-mountain.m-right+.sp-snow-ground+.sp-cast>(.sp-char.sp-cartman>(.sp-head>.sp-hat+(.sp-eyes>.sp-eye*2)+.sp-mouth+.sp-chin)+(.sp-body>.sp-hand.left+.sp-hand.right)+.sp-pants+.sp-shoes)+(.sp-char.sp-kyle>(.sp-head>(.sp-hat>.sp-flap.left+.sp-flap.right)+(.sp-eyes>.sp-eye*2)+.sp-mouth)+(.sp-body>.sp-pocket.left+.sp-pocket.right+.sp-hand.left+.sp-hand.right)+.sp-pants+.sp-shoes)+(.sp-char.sp-stan>(.sp-head>.sp-hat+(.sp-eyes>.sp-eye*2)+.sp-mouth)+(.sp-body>.sp-hand.left+.sp-hand.right)+.sp-pants+.sp-shoes)+(.sp-char.sp-kenny>(.sp-head>.sp-hood-inner>.sp-face-hole>.sp-eyes>.sp-eye*2)+(.sp-body>.sp-hand.left+.sp-hand.right)+.sp-pants+.sp-shoes))+.sp-notes>(article>h3+p)*4+hr+h3+pre>code)^a.back-to-top+footer.site-footer>.footer-inner>(div>p+small)+nav>ul>li*7>a^^^script
```

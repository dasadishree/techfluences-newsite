<script>
    import "./page.css";
    const archiveItems = [
        {
            title: 'The Illusion of Choice: Are Algorithms Making Our Decisions for Us?',
            category: 'BLOG',
            image: '/images/archive/illusion.png',
            link: '/blog-pages/illusion-of-choice.html'
        },
        {
            title: 'Cybersecurity Catastrophe',
            category: 'BLOG',
            image: '/images/archive/cyber-catastrophe.png',
            link: '/blog-pages/cybersecurity-catastrophe.html'
        },
        {
            title: 'History of Coding',
            category: 'BLOG',
            image: '/images/archive/history-coding.png',
            link: '/blog-pages/history-of-coding.html'
        },
        {
            title: 'Web Dev Basics',
            category: 'BLOG',
            image: '/images/archive/web-dev-guide.png',
            link: '/blog-pages/web-dev-basics.html'
        },
        {
            title: "History of Debugging",
            category: "BLOG",
            image: "https://026eecf95c.cbaul-cdnwnd.com/b58983c34de9d768e1d335200398a7a7/200000051-2f3262f32a/700/blog%20cover%20templates-1.webp?ph=026eecf95c",
            link: "/blog-pages/history-of-debugging.html"
        },
        {
            title: "Cybersecurity Basics",
            category: "BLOG",
            image: "/images/archive/cyber-basics.png",
            link: "/blog-pages/cybersecurity-basics.html",
        },
        {
            title: "The Ultimate Glow-Up of Artificial Intelligence",
            category: "BLOG",
            image: "/images/archive/ai.jpg",
            link: "/blog-pages/ai-glow-up.html"
        },
        {
            title: "History of Women in Tech",
            category: "BLOG", 
            image: "/images/archive/womenintech.jpg",
            link: "/blog-pages/women-in-tech.html"
        },
        {
            title: "Grace Hopper",
            category: "BLOG",
            image: "/images/archive/gracehopper.jpg",
            link: "/blog-pages/grace-hopper.html"
        },
        {
            title: "The Importance of Data Privacy",
            category: "BLOG",
            image: "/images/archive/dataprivacy.jpg",
            link: "/blog-pages/data-privacy.html"
        },
        {
            title: "Spotlight on Reshma Saujani",
            category: "BLOG",
            image: "/images/archive/Reshma.png",
            link: "/blog-pages/reshma-saujani.html"
        },
        {
            title: "The Double-Edged Sword of Ethical Hacking",
            category: "BLOG",
            image: "/images/archive/ethicalhacking.png",
            link: "/blog-pages/ethical-hacking.html"
        },
        {
            title: "Simple Valentine's Day Website",
            category: "TUTORIAL",
            image: "https://hc-cdn.hel1.your-objectstorage.com/s/v3/44cd3789587b4ca7954bb1465262115b02eab8e0_valentine.png",
            link: "/tutorial-pages/valentine.html"
        },
        {
            title: "Python Basics",
            category: "TUTORIAL",
            image: "https://026eecf95c.cbaul-cdnwnd.com/b58983c34de9d768e1d335200398a7a7/200000059-d3431d3433/700/blog%20cover%20templates%20%281%29.webp?",
            link: "/tutorial-pages/pythonbasics.html"
        }
    ];
</script>

<svelte:head>
    <title>Archive</title>
    <meta name="description" content="old techfluences blogs & tutorials!"/>
</svelte:head>

<main class="archive-page">
    <div class="archive-content">
        <header class="archive-header">
            <div class="brand">
                    <a href="/" class="brand-home">
                        <div class="brand-icon">✳</div>
                        <div>
                            <h1>techfluences</h1>
                        </div>
                    </a>

                    <div class="brand-subtitle">
                        <p>adishree's blog →</p>
                        <a href="https://dasadishree.me" target="_blank" rel="noopener noreferrer">
                            see my personal site
                        </a>
                    </div>
            </div>

            <h2>ARCHIVE</h2>
        </header>

        <p class="archive-notice">Please excuse any missing files / screenshots, they have been lost to time since this is an archive of old Techfluences content!</p>

        <section class="archive-grid">
            {#each archiveItems as item}
            <a 
                class="archive-card"
                href={item.link}
                rel="noreferrer"
                aria-label={`Open ${item.title}`} 
            >
                <img src={item.image} alt={item.title} loading="lazy"/>
                <div class="card-overlay">
                    <span class="card-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <span class="card-arrow">↗</span>
                </div>
            </a>
            {/each}
        </section>
    </div>
</main>
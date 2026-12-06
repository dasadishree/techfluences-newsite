<script>
    const socials = [
        { name: 'Instagram', icon: 'ig', url: 'https://instagram.com/techfluences' },
        { name: 'TikTok', icon: 'tt', url: 'https://tiktok.com/@techfluences' }
    ];

    const navigation = [
        { name: 'ARCHIVE', href: '/archive' },
        { name: 'BLOGS', href: '/blogs' },
        { name: 'VLOGS', href: '/vlogs' }
    ];
</script>

<svelte:head>
    <title>Techfluences - Adishree's Blog</title>
    <meta
        name="description"
        content="Adishree's Blog - content related to tech, everyday life, high school (and eventually college), sidequests, etc"
    />
</svelte:head>

<header class="header">
    <div class="header-inner">
        <a href="/" class="brand">
            <div class="brand-icon">✳</div>
            <div>
                <h1>techfluences</h1>
                <p>adishree's blog <span>→</span> see my personal site</p>
            </div>
        </a>
    </div>
</header>

<main>
    <section class="intro">
        <div class="intro-copy">
            <p class="eyebrow">about / intro</p>
            <h2>hi techfluencers!! <span>✳</span></h2>
            <p class="description">
                Techfluences started as a youth organization to create educational tech-related content, but since then, it's turned into a more personal outlet for me to vlog and share my experiences to a digital world!
            </p>
        </div>

        <div class="socials">
            <span>find me at @techfluences on social media</span>
            {#each socials as social}
                <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.name}>
                    {social.icon === 'ig' ? '◎' : '♪'}
                </a>
            {/each}
            <strong>@techfluences</strong>
        </div>
    </section>

    <section class="navigation">
        <p class="section-label">CONTENT</p>
        <div class="nav-grid">
            {#each navigation as item, i}
            <a class="nav-card card-{i + 1}" href={item.href}>
                <div class="card-number">0{i+1}</div>
                <div class="card-bottom">
                    <h3>{item.name.toLowerCase()}</h3>
                    <span>explore →</span>
                </div>
            </a>
            {/each}
        </div>
    </section>
</main>

<style>
    .header{
        background: #d6e5f8;
        padding: 22px 7%;
    }
    .header-inner{
        max-width: 1200px;
        margin: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .brand{
        display: flex;
        align-items: center;
        gap: 14px;
    }
    .brand-icon{
        width: 55px;
        height: 55px;
        background: #668bbd;
        border-radius: 16px;
        display: grid;
        place-items: center;
        color: white;
        font-size: 35px;
    }
    .brand h1{
        font-size: 32px;
        color: #3676a9;
        margin: 0;
        font-weight: 800;
        letter-spacing: -1.8px;
    }
    .brand p{
        color: #52799d;
        margin: 2px 0 0;
        font-size: 12px;
    }
    .brand p span{
        margin: 0 5px;
    }
    .header-note{
        font-size: 12px;
        color: #52799d;
    }
    main{
        max-width: 1200px;
        margin: auto;
        padding: 65px 7%;
    }
    .intro{
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 30px;
        padding-bottom: 50px;
        border-bottom: 1px solid #e8dfd4;
    }
    .eyebrow, .section-label{
        font-size: 10px;
        letter-spacing: 2px;
        font-weight: 700;
        color: #a18d7d;
    }
    .intro h2{
        font-family: "Instrument Serif", serif;
        font-size: clamp(55px, 8vw, 90px);
        font-weight: 400;
        margin: 12px 0;
        letter-spacing: -2px;
    }
    .intro h2 span{
        color: #e9a6b4;
    }
    .description{
        max-width: 480px;
        line-height: 1.8;
        font-size: 14px;
        color: #81766d;
    }
    .socials{
        display: flex;
        align-items: center;
        gap: 13px;
        flex-wrap: wrap;
    }
    .socials > span{
        width: 100%;
        font-size: 9px;
        letter-spacing: 1.5px;
        color: #a18d7d;
    }
    .socials a{
        width: 35px;
        height: 35px;
        border: 1px solid #e6dcd1;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 20px;
        transition: 0.2s;
    }
    .socials a:hover{
        background: #d6e5f8;
        transform: translateY(-3px);
    }
    .socials strong{
        font-size: 12px;
    }
    .navigation{
        padding-top: 35px;
    }
    .nav-grid{
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 18px;
        margin-top: 20px;
    }
    .nav-card{
        min-height: 240px;
        padding: 22px;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: transform 0.25s;
    }
    .nav-card:hover{
        transform: translateY(-6px) rotate(-1deg);
    }
    .card-1{ background: #d6e5f8; }
    .card-2{ background: #f4dce0; }
    .card-3{ background: #dce9d6; }
    .card-number{
        font-size: 12px;
        color: #716a64;
    }
    .card-bottom{
        display: flex;
        justify-content: space-between;
        align-items: end;
    }
    .card-bottom h3{
        font-family: "Instrument Serif", serif;
        font-size: 40px;
        font-weight: 400;
        margin: 0;
    }
    .card-bottom span{
        font-size: 11px;
    }
    @media(max-width: 650px) {
        main{
            padding: 40px 6%;
        }
        .intro{
            align-items: start;
            flex-direction: column;
        }
        .nav-grid{
            grid-template-columns: 1fr;
        }
        .nav-card{
            min-height: 170px;
        }
        .header-note{
            display: none;
        }
    }
</style>
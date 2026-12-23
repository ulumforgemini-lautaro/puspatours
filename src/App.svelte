<script>
  import { onMount } from 'svelte';
  import SvgDefs from './components/SvgDefs.svelte';
  import Hero from './components/Hero.svelte';
  import Planner from './components/Planner.svelte';
  import TrustStrip from './components/TrustStrip.svelte';
  import Destinations from './components/Destinations.svelte';
  import Packages from './components/Packages.svelte';
  import HowToOrder from './components/HowToOrder.svelte';
  import Contact from './components/Contact.svelte';
  import Footer from './components/Footer.svelte';
  import FloatingActions from './components/FloatingActions.svelte';

  onMount(() => {
    import('./appLogic.js');
  });
</script>

<a href="#main" class="sr-only z-[80] rounded-full bg-secondary-50 px-5 py-3 text-sm font-semibold text-primary-900 shadow-soft focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Lewati ke konten utama</a>

<SvgDefs />

<div id="top" class="overflow-x-clip">
  <Hero />
  <Planner />
  <main id="main">
    <TrustStrip />
    <Destinations />
    <Packages />
    <HowToOrder />
    <Contact />
  </main>
  <Footer />
</div>

<FloatingActions />
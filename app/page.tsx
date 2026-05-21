import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Election from '../components/Election';
import Philosophy from '../components/Philosophy';
import Issues from '../components/Issues';
import States from '../components/States';
import Wings from '../components/Wings';
import Chapters from '../components/Chapters';
import Membership from '../components/Membership';
import Feed from '../components/Feed';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Election />
        <Philosophy />
        <Issues />
        <States />
        <Wings />
        <Chapters />
        <Membership />
        <Feed />
      </main>
      <Footer />
    </>
  );
}

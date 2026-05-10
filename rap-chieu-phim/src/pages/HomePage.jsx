import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import MovieSection from '../components/MovieSection';
import PromoSection from '../components/PromoSection';
import BottomNav from '../components/BottomNav';
import Footer from '../components/Footer';
import { playingMovies, upcomingMovies } from '../data';

const HomePage = () => {
  return (
    <>
      <Header />
      <main className="pt-20 pb-24">
        <HeroBanner />
        <MovieSection 
          title="PHIM ĐANG CHIẾU"
          description="Khám phá những siêu phẩm điện ảnh mới nhất tại rạp"
          linkText="Xem tất cả"
          movies={playingMovies}
          isUpcoming={false}
        />
        <PromoSection />
        <MovieSection 
          title="PHIM SẮP CHIẾU"
          movies={upcomingMovies}
          isUpcoming={true}
        />
      </main>
      <BottomNav />
      <Footer />
    </>
  );
};

export default HomePage;

'use strict';

// difine links
const api_key = '39ec97dbcd6b49df79970f39a78e95ac';
const access_token =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzOWVjOTdkYmNkNmI0OWRmNzk5NzBmMzlhNzhlOTVhYyIsIm5iZiI6MTc1NDU4MDc2Ny40LCJzdWIiOiI2ODk0YzcxZjlkMWQ3ODgyZWY2NmU4Y2QiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.kcVNTSpeoBJo-srnE2HEiVjmtQUbzOh3U0CPkP22_3U';

const base_url = 'https://api.themoviedb.org/3';
const base_img = 'https://image.tmdb.org/t/p/w500';
const get_movies = 'discover/movie';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${access_token}`,
  },
};

// search form
const search_form = document.getElementById('search_form');
const search_section = document.querySelector('.search-section');
search_section.style.display = 'none';
search_form.addEventListener('submit', function (e) {
  e.preventDefault();

  const url = `${base_url}/search/movie?query=${this.search.value}`;

  const search_results = document.querySelector('.search-results');

  fetch(url, options)
    .then(res => res.json())
    .then(json => {
      search_section.style.display = 'block';
      search_results.innerHTML += '';
      json.results.map(result => {
        search_results.innerHTML += ` 
      <div class="col-lg-3 col-md-6 col-12 mb-4 mb-lg-0">
              <div class="custom-block custom-block-overlay">
                <a href="detail-page.html" class="custom-block-image-wrap">
                  <img
                    src=${base_img}${result.poster_path}
                    class="custom-block-image img-fluid"
                    alt=""
                  />
                </a>

                <div class="custom-block-info custom-block-overlay-info">
                  <h5 class="mb-1">
                    <a href="listing-page.html"> ${result.original_title} </a>
                  </h5>

                  <p class="badge mb-0">50 Episodes</p>
                </div>
              </div>
            </div>
`;
      });
    });
});

//--------------END Search Movies----------------------

// Being Page
async function fetchMovies(api) {
  const response = await fetch(api);
  const data = await response.json();
  SentCarousel(data.results);
  getMovieDate(data.results);
}

const api_url = `${base_url}/${get_movies}?api_key=${api_key} `;
fetchMovies(api_url);

//---------------------------------------------------

// for Carousel function
async function SentCarousel(movies) {
  const carousel = document.querySelector('.owl-carousel');
  console.log(movies);

  await movies.map(movie => {
    const movie_title = movie.original_title.split(' ').slice(0, 3).join(' ');

    carousel.innerHTML += `<div class="owl-carousel-info-wrap item">
    
      <img src="images/${
        movie.adult ? 'hell' : 'verified'
      }.png" class="owl-carousel-verified-image img-fluid" alt=""> 
      <img src=${base_img}${
      movie.poster_path
    } class="owl-carousel-image img-fluid" alt="">
      
        <div class="owl-carousel-info">
          <h6 calss="mb-2">
            ${movie.original_title}
            
          </h6>
          <span class="badge">Storytelling</span>
          <span class="badge">Business</span>
        </div>
        <div class="social-share">
          <ul class="social-icon">
            <li class="social-icon-item"><a href="#" class="social-icon-link bi-twitter"></a></li>
            <li class="social-icon-item"><a href="#" class="social-icon-link bi-facebook"></a></li>
          </ul>
        </div>
    </div>`;
  });

  $('.owl-carousel').owlCarousel({
    center: true,
    loop: true,
    margin: 30,
    autoplay: false,
    responsiveClass: true,
    responsive: {
      0: {
        items: 2,
      },
      767: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  });
}

//------------END Carousel function------------------

// for Details Movies
function getMovieDate(movies) {
  let movies_urls = [];

  const latest_episodes = document.querySelector('.latest');

  movies.map(movie => {
    const url = `${base_url}/movie/${movie.id}`;
    movies_urls.push(url);
  });

  const movies_urls_to_fetch = movies_urls.slice(0, 2);

  movies_urls_to_fetch.forEach(url => {
    fetch(url, options)
      .then(res => res.json())
      .then(json => {
        latest_episodes.innerHTML += `   <div class="col-lg-6 col-12 mb-4 mb-lg-0">
                      <div class="custom-block d-flex">
                        <div class="">
                          <div class="custom-block-icon-wrap">
                            <div class="section-overlay"></div>
                            <a
                              href="detail-page.html"
                              class="custom-block-image-wrap"
                            >
                              <img
                                src=${base_img}${json.poster_path} 
                                class="custom-block-image img-fluid"
                                alt=""
                              />

                              <a href="#" class="custom-block-icon">
                                <i class="bi-play-fill"></i>
                              </a>
                            </a>
                          </div>

                          <div class="mt-2">
                            <a href="#" class="btn custom-btn"> Subscribe </a>
                          </div>
                        </div>

                        <div class="custom-block-info">
                          <div class="custom-block-top d-flex mb-1">
                            <small class="me-4">
                              <i class="bi-clock-fill custom-icon"></i>
                              50 Minutes
                            </small>

                            <small>Episode <span class="badge">15</span></small>
                          </div>

                          <h5 class="mb-2">
                            <a href="detail-page.html"> ${json.original_title}</a>
                          </h5>

                          <div class="profile-block d-flex">
                            <img
                              src=${base_img}${json.production_companies[0].logo_path}
                              class="profile-block-image img-fluid"
                              alt=""
                            />

                            <p>
                              Elsa
                              <img
                                src="images/verified.png"
                                class="verified-image img-fluid"
                                alt=""
                              />
                              <strong>Influencer</strong>
                            </p>
                          </div>

                          <p class="mb-0">Lorem Ipsum dolor sit amet consectetur</p>

                          <div
                            class="custom-block-bottom d-flex justify-content-between mt-3"
                          >
                            <a href="#" class="bi-headphones me-1">
                              <span>120k</span>
                            </a>

                            <a href="#" class="bi-heart me-1">
                              <span>42.5k</span>
                            </a>

                            <a href="#" class="bi-chat me-1">
                              <span>11k</span>
                            </a>

                            <a href="#" class="bi-download">
                              <span>50k</span>
                            </a>
                          </div>
                        </div>

                        <div class="d-flex flex-column ms-auto">
                          <a href="#" class="badge ms-auto">
                            <i class="bi-heart"></i>
                          </a>

                          <a href="#" class="badge ms-auto">
                            <i class="bi-bookmark"></i>
                          </a>
                        </div>
                      </div>
                    </div>

                   
              `;
      });
  });
}

//---------------------END Details Movies------------------

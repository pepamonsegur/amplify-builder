import { Hero } from './components/Hero';
import { Layout } from './components/Layout';
import { ImageSlider } from './components/ImageSlider';
import { MapComponent } from './components/Map';



const artists = [
  { name: 'Snow Patrol', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
  { name: 'Myles Smith', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
  { name: 'Tom Walker', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
  { name: 'Shed Seven', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
  { name: 'Shed Seven', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
  { name: 'Shed Seven', image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg' },
];


function App() {
  return (
    <Layout>
        <Hero
          videoSrc="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/video.mp4"
          title="MAKE YOUR SUNDAY MEMORABLE AT TRNSMT"
          price="TICKETS ON SALE FROM 69,99€*"
          deadline="Until 27/05 or end of stock"
          ctaLabel="GET TICKETS"
        />
      <ImageSlider
        title="Festival Highlights"
        subtitle="Sunday, July 13"
        items={artists} />

        <div className="container">
          <h2 className="h4 text-color-content font-balance">Festival Location</h2>
          <div className="spacer-md"></div>
          <MapComponent />
        </div>

        <footer class="footer"><div section-width="default" class="padding-global"><div class="container-large"><div class="spacer-xlarge"></div><div class="footer_top-layout"><nav class="footer_nav"><div class="w-layout-grid footer_menu-wrap"><div class="footer_link-column"><div class="text-weight-semibold">Follow us</div><div class="spacer-xsmall"></div><div blocks-name="footer2_social-list" blocks-slot-children="ST232" class="w-layout-grid footer_social-list"><a aria-label="Opens in a new tab" rel="noopener" href="https://www.instagram.com/TRNSMTfest/" target="_blank" class="footer_social-item w-inline-block"><div class="icon-embed-xsmall"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true" role="presentation"><path fill-rule="evenodd" clip-rule="evenodd" d="M16 3H8C5.23858 3 3 5.23858 3 8V16C3 18.7614 5.23858 21 8 21H16C18.7614 21 21 18.7614 21 16V8C21 5.23858 18.7614 3 16 3ZM19.25 16C19.2445 17.7926 17.7926 19.2445 16 19.25H8C6.20735 19.2445 4.75549 17.7926 4.75 16V8C4.75549 6.20735 6.20735 4.75549 8 4.75H16C17.7926 4.75549 19.2445 6.20735 19.25 8V16ZM16.75 8.25C17.3023 8.25 17.75 7.80228 17.75 7.25C17.75 6.69772 17.3023 6.25 16.75 6.25C16.1977 6.25 15.75 6.69772 15.75 7.25C15.75 7.80228 16.1977 8.25 16.75 8.25ZM12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5027 10.8057 16.0294 9.65957 15.1849 8.81508C14.3404 7.97059 13.1943 7.49734 12 7.5ZM9.25 12C9.25 13.5188 10.4812 14.75 12 14.75C13.5188 14.75 14.75 13.5188 14.75 12C14.75 10.4812 13.5188 9.25 12 9.25C10.4812 9.25 9.25 10.4812 9.25 12Z" fill="currentColor" fill-opacity="0.8"></path></svg></div><div class="sr-only">Instagram</div></a><a aria-label="Opens in a new tab" rel="noopener" href="https://www.tiktok.com/@trnsmtfest" target="_blank" class="footer_social-item w-inline-block"><div class="icon-embed-xsmall"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true" role="presentation"><path d="M16 8.24537V15.5C16 19.0899 13.0899 22 9.5 22C5.91015 22 3 19.0899 3 15.5C3 11.9101 5.91015 9 9.5 9C10.0163 9 10.5185 9.06019 11 9.17393V12.3368C10.5454 12.1208 10.0368 12 9.5 12C7.567 12 6 13.567 6 15.5C6 17.433 7.567 19 9.5 19C11.433 19 13 17.433 13 15.5V2H16C16 4.76142 18.2386 7 21 7V10C19.1081 10 17.3696 9.34328 16 8.24537Z" fill="currentColor" fill-opacity="0.8"></path></svg></div><div class="sr-only">TikTok</div></a><a aria-label="Opens in a new tab" rel="noopener" href="https://www.facebook.com/TRNSMTfest" target="_blank" class="footer_social-item w-inline-block"><div class="icon-embed-xsmall"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true" role="presentation"><path d="M22 12.0611C22 6.50451 17.5229 2 12 2C6.47715 2 2 6.50451 2 12.0611C2 17.0828 5.65684 21.2452 10.4375 22V14.9694H7.89844V12.0611H10.4375V9.84452C10.4375 7.32296 11.9305 5.93012 14.2146 5.93012C15.3088 5.93012 16.4531 6.12663 16.4531 6.12663V8.60261H15.1922C13.95 8.60261 13.5625 9.37822 13.5625 10.1739V12.0611H16.3359L15.8926 14.9694H13.5625V22C18.3432 21.2452 22 17.083 22 12.0611Z" fill="currentColor" fill-opacity="0.8"></path></svg></div><div class="sr-only">Facebook</div></a><a aria-label="Opens in a new tab" rel="noopener" href="https://x.com/TRNSMTfest" target="_blank" class="footer_social-item w-inline-block"><div class="icon-embed-xsmall"><svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 597 559" fill="none"><path d="M1.78009 0.731445L231.85 308.351L0.330078 558.461H52.4401L255.14 339.481L418.91 558.461H596.23L353.21 233.541L568.71 0.731445H516.6L329.93 202.401L179.1 0.731445H1.78009ZM78.4101 39.1115H159.87L519.59 520.081H438.13L78.4101 39.1115Z" fill="currentColor"></path></svg></div><div class="sr-only">YouTube</div></a></div></div><div class="footer_link-column"><div class="footer_content-wrapper-2"><div class="text-weight-semibold">Legal</div></div><div class="spacer-xsmall"></div><div class="footer_links-list"><ul role="list" class="footer_links-list w-list-unstyled"><li class="footer_list-item"><a aria-label="Opens in a new tab" rel="noopener" href="https://www.arenalsound.com/wp-content/uploads/2025/03/AS2025-ESP-Aviso-Legal.pdf" target="_blank" class="footer_link">Privacy Policy</a></li><li class="footer_list-item"><a aria-label="Opens in a new tab" rel="noopener" href="http://ttps://www.arenalsound.com/wp-content/uploads/2025/03/AS2025-ESP-Cond.-generales.pdf" target="_blank" class="footer_link">Cookie-settings</a></li><li class="footer_list-item"><a aria-label="Opens in a new tab" rel="noopener" href="https://www.arenalsound.com/wp-content/uploads/2025/03/AS2025-ES-Politica-de-privacidad.pdf" target="_blank" class="footer_link">Contact Us</a></li><li class="footer_list-item"></li></ul></div></div></div></nav></div><div class="spacer-xxlarge"></div></div></div></footer>



    </Layout>
  );
}

export default App;

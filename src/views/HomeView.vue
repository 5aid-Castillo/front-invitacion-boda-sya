<script setup lang="ts">
import '../styles.css';
import HeroSection from '../components/hero/HeroSection.vue';
import InvitationSection from '../components/invitation/InvitationSection.vue';
import SaveTheDateSection from '../components/save-the-date/SaveTheDateSection.vue';
import saveTheDateVideo from '../assets/vidio.mp4'
import Countdown from '../components/details/Countdown.vue';
import WeddingDetailsSection from '../components/details/WeddingDetailsSection.vue';
import AccommodationSection from '../components/accommodation/AccommodationSection.vue';
import GiftRegistrySection from '../components/gifts/GiftRegistrySection.vue';
import RsvpSection from '../components/invitation/RsvpSection.vue';
import GallerySection from '../components/details/GallerySection.vue'; 
import { galleryImages } from '../data/galleryData';


const handleRsvpConfirmed = (payload: {
  attending: true
  guestCount: number
}) => {
  console.log('Asistencia confirmada:', payload)
}

const handleRsvpDeclined = () => {
  console.log('El invitado declinó la invitación')
}
</script>

<template>
  <div id="app">
    <HeroSection />

    <InvitationSection />
    <Countdown
  target-date="2027-04-10T17:00:00-06:00"
  eyebrow="Cada vez falta menos"
  title="Nuestro gran día"
  completed-message="¡Hoy comienza nuestra historia para siempre!"
/>
   <SaveTheDateSection
    :video-url="saveTheDateVideo"
    title="Save the date"
    date-text="April 10"
    description="Una fecha para recordar."
  />
   <WeddingDetailsSection
    date="Sábado, 10 de abril de 2027"
    :ceremony="{
      time: '17:00 h',
      title: 'Ceremonia',
      venue: 'Parroquia de San Miguel',
      address: 'Centro, Puebla, Puebla',
      description: 'Acompáñanos a celebrar nuestra unión.',
      mapUrl: 'https://maps.google.com/?q=Parroquia+de+San+Miguel+Puebla'
    }"
    :reception="{
      time: '19:00 h',
      title: 'Recepción',
      venue: 'Salón de eventos',
      address: 'Puebla, Puebla',
      description: 'Celebremos juntos con cena, música y alegría.',
      mapUrl: 'https://maps.google.com/?q=Salon+de+eventos+Puebla'
    }"
  />
  <AccommodationSection
  :accommodations="[
    {
      name: 'Hotel Boutique',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Boutique+Puebla'
    },
    {
      name: 'Hotel Principal',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Principal+Puebla'
    }
  ]"
/>
  <GiftRegistrySection
  :registries="[
    {
      name: 'Liverpool',
      description: 'Nuestra mesa de regalos',
      url: 'https://mesaderegalos.liverpool.com.mx/...'
    }
  ]"
/>
<RsvpSection
  :max-guests="4"
  @confirmed="handleRsvpConfirmed"
  @declined="handleRsvpDeclined"
/>
   <GallerySection
  :images="galleryImages"
/>






  </div>
</template>

<style scoped></style>

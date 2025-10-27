/**
 * ===========================================
 * NAV.JS - Control de Navegación
 * ===========================================
 * Archivo: js/nav.js
 * Propósito: Controla el menú hamburguesa responsive
 * Dependencias: header.css
 * ===========================================
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  
  // Obtener elementos del DOM
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  
  // Verificar que los elementos existen
  if (!burger || !navLinks) {
    console.error('Error: No se encontraron elementos de navegación');
    return;
  }
  
  /**
   * Toggle del menú móvil
   * Alterna la clase 'active' para mostrar/ocultar el menú
   */
  burger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
  
  /**
   * Cerrar menú al hacer clic en un enlace
   * Mejora la UX en dispositivos móviles
   */
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('active');
    });
  });
  
  /**
   * Cerrar menú al hacer clic fuera de él
   * Solo en dispositivos móviles
   */
  document.addEventListener('click', function(event) {
    const isClickInsideNav = navLinks.contains(event.target);
    const isClickOnBurger = burger.contains(event.target);
    
    if (!isClickInsideNav && !isClickOnBurger && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
  
  console.log('✓ Navegación inicializada correctamente');
});
/**
 * ===========================================
 * LOADER.JS - Control de Animación de Carga
 * ===========================================
 * Archivo: js/loader.js
 * Propósito: Controla la animación de carga de 5 segundos
 * Dependencias: loader.css
 * ===========================================
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  
  // Obtener el elemento del loader
  const loader = document.getElementById('loader');
  
  // Verificar que el elemento existe
  if (!loader) {
    console.error('Error: No se encontró el elemento loader');
    return;
  }
  
  /**
   * Verificar si ya se cargó la página en esta sesión
   * Usa sessionStorage para persistir durante la sesión del navegador
   */
  const hasLoadedBefore = sessionStorage.getItem('hasLoaded');
  
  /**
   * Función para ocultar el loader
   * Agrega la clase 'hidden' y lo remueve del DOM después de la transición
   */
  function hideLoader() {
    loader.classList.add('hidden');
    
    // Limpiar el loader del DOM después de la transición (800ms)
    setTimeout(function() {
      loader.style.display = 'none';
      console.log('✓ Loader removido del DOM');
    }, 800);
  }
  
  /**
   * Lógica de carga
   */
  if (!hasLoadedBefore) {
    // PRIMERA VEZ: Mostrar animación por 5 segundos
    console.log('Primera carga - Mostrando animación completa (5s)');
    
    setTimeout(function() {
      hideLoader();
      sessionStorage.setItem('hasLoaded', 'true');
      console.log('✓ Animación completada - Marcado como cargado');
    }, 5000);
    
  } else {
    // YA CARGÓ ANTES: Ocultar inmediatamente
    console.log('Recarga - Ocultando loader inmediatamente');
    hideLoader();
  }
  
  /**
   * Guardar timestamp de carga para estadísticas
   * Puede usarse para analytics o debugging
   */
  localStorage.setItem('lastLoadTime', Date.now());
});

/**
 * Event listener adicional para cuando todos los recursos estén cargados
 * Útil para debugging y optimización
 */
window.addEventListener('load', function() {
  console.log('✓ Todos los recursos cargados');
  localStorage.setItem('resourcesLoaded', Date.now());
});
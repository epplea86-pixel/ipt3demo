/**
 * ===========================================
 * MAP.JS - Control de Mapa Responsive
 * ===========================================
 * Archivo: js/map.js
 * Propósito: Ajusta el tamaño del mapa según el viewport
 * Dependencias: main.css
 * Solo se usa en: contacto.html
 * ===========================================
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  
  // Obtener elemento del iframe del mapa
  const mapIframe = document.getElementById('mapIframe');
  
  // Verificar que el elemento existe (solo en página de contacto)
  if (!mapIframe) {
    console.log('Página sin mapa - map.js no es necesario');
    return;
  }
  
  /**
   * Configuración de tamaños del mapa
   * Define dimensiones para cada breakpoint responsive
   */
  const mapSizes = {
    small: { width: '400', height: '300' },   // Móviles
    medium: { width: '600', height: '450' },  // Tablets
    large: { width: '800', height: '600' }    // Desktop
  };
  
  /**
   * Actualiza el tamaño del mapa
   * @param {string} size - 'small', 'medium' o 'large'
   */
  function updateMapSize(size) {
    const dimensions = mapSizes[size];
    
    if (!dimensions) {
      console.error('Tamaño de mapa inválido:', size);
      return;
    }
    
    mapIframe.setAttribute('width', dimensions.width);
    mapIframe.setAttribute('height', dimensions.height);
    
    console.log('✓ Mapa actualizado a tamaño: ' + size + ' (' + dimensions.width + 'x' + dimensions.height + ')');
  }
  
  /**
   * Determina el tamaño según el ancho de la ventana
   * @returns {string} 'small', 'medium' o 'large'
   */
  function getResponsiveSize() {
    const width = window.innerWidth;
    
    if (width <= 767) return 'small';
    if (width <= 1024) return 'medium';
    return 'large';
  }
  
  /**
   * Inicialización
   * Establece el tamaño inicial del mapa
   */
  const initialSize = getResponsiveSize();
  updateMapSize(initialSize);
  console.log('✓ Mapa inicializado');
  
  /**
   * Event listener para cambios en el tamaño de la ventana
   * Usa setTimeout para evitar múltiples actualizaciones rápidas (debounce)
   */
  let resizeTimeout;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    
    resizeTimeout = setTimeout(function() {
      const newSize = getResponsiveSize();
      updateMapSize(newSize);
    }, 300); // Esperar 300ms después del último resize
  });
  
  console.log('✓ Listener de resize configurado');
});
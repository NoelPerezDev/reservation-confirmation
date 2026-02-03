        // Función para verificar si EmailJS está cargado
        function checkEmailJS() {
            return new Promise((resolve, reject) => {
                let attempts = 0;
                const maxAttempts = 10;
                
                const interval = setInterval(() => {
                    attempts++;
                    console.log(`Intento ${attempts}: Verificando EmailJS...`);
                    
                    if (typeof emailjs !== 'undefined') {
                        clearInterval(interval);
                        emailjs.init('Ywe9xbfT4_vqxgBde');
                        console.log('✅ EmailJS inicializado correctamente');
                        resolve(true);
                    } else if (attempts >= maxAttempts) {
                        clearInterval(interval);
                        console.error('❌ EmailJS no se pudo cargar después de', maxAttempts, 'intentos');
                        reject(false);
                    }
                }, 200);
            });
        }

        // Intentar cargar EmailJS cuando el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => checkEmailJS());
        } else {
            checkEmailJS();
        }

        const { createApp } = Vue;

        createApp({
            data() {
                return {
                    // Carousel
                    currentSlide: 0,
                    carouselImages: [
                        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop',
                        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=400&fit=crop',
                        'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&h=400&fit=crop',
                        'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=400&fit=crop'
                    ],
                    
                    // Calendar
                    currentMonth: new Date().getMonth(),
                    currentYear: new Date().getFullYear(),
                    selectedDate: null,
                    daysOfWeek: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                    
                    // Form
                    guests: '',
                    mealType: 'lunch',
                    selectedTime: '',
                    zone: '',
                    name: '',
                    email: '',
                    
                    // UI state
                    isSubmitting: false,
                    showSuccessModal: false,
                    showErrorModal: false,
                    errorMessage: ''
                }
            },
            computed: {
                currentMonthName() {
                    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                                  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
                    return months[this.currentMonth];
                },
                
                canGoNextMonth() {
                    const maxDate = new Date();
                    maxDate.setDate(maxDate.getDate() + 45);
                    const currentViewDate = new Date(this.currentYear, this.currentMonth + 1, 1);
                    return currentViewDate <= maxDate;
                },
                
                calendarDays() {
                    const days = [];
                    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
                    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    
                    const maxDate = new Date();
                    maxDate.setDate(maxDate.getDate() + 45);
                    maxDate.setHours(0, 0, 0, 0);
                    
                    // Get the day of week (0 = Sunday, 1 = Monday, etc.)
                    let startDay = firstDay.getDay();
                    // Convert Sunday (0) to 7, then subtract 1 to make Monday = 0
                    startDay = startDay === 0 ? 6 : startDay - 1;
                    
                    // Add empty cells for days before month starts
                    for (let i = 0; i < startDay; i++) {
                        days.push({ id: `empty-${i}`, label: '', date: null, disabled: true, empty: true });
                    }
                    
                    // Add actual days
                    for (let day = 1; day <= lastDay.getDate(); day++) {
                        const date = new Date(this.currentYear, this.currentMonth, day);
                        date.setHours(0, 0, 0, 0);
                        const isPast = date < today;
                        const isTooFar = date > maxDate;
                        
                        days.push({
                            id: `day-${day}`,
                            label: day,
                            date: date,
                            disabled: isPast || isTooFar
                        });
                    }
                    
                    return days;
                },
                
                availableTimes() {
                    const times = [];
                    let startHour, startMinute, endHour, endMinute;
                    
                    if (this.mealType === 'lunch') {
                        startHour = 13;
                        startMinute = 0;
                        endHour = 15;
                        endMinute = 15;
                    } else {
                        startHour = 20;
                        startMinute = 0;
                        endHour = 23;
                        endMinute = 15;
                    }
                    
                    let hour = startHour;
                    let minute = startMinute;
                    
                    while (hour < endHour || (hour === endHour && minute <= endMinute)) {
                        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                        times.push(timeString);
                        
                        minute += 15;
                        if (minute >= 60) {
                            minute = 0;
                            hour++;
                        }
                    }
                    
                    return times;
                },
                
                isFormValid() {
                    return this.selectedDate && 
                           this.guests && 
                           this.selectedTime && 
                           this.zone && 
                           this.name.trim() && 
                           this.email.trim() && 
                           this.isValidEmail(this.email);
                }
            },
            methods: {
                // Carousel methods
                startCarousel() {
                    setInterval(() => {
                        this.currentSlide = (this.currentSlide + 1) % this.carouselImages.length;
                    }, 4000);
                },
                
                // Calendar methods
                previousMonth() {
                    if (this.currentMonth === 0) {
                        this.currentMonth = 11;
                        this.currentYear--;
                    } else {
                        this.currentMonth--;
                    }
                },
                
                nextMonth() {
                    if (!this.canGoNextMonth) return;
                    
                    if (this.currentMonth === 11) {
                        this.currentMonth = 0;
                        this.currentYear++;
                    } else {
                        this.currentMonth++;
                    }
                },
                
                selectDate(day) {
                    if (day.disabled || !day.date) return;
                    this.selectedDate = day.date;
                },
                
                // Form methods
                isValidEmail(email) {
                    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return re.test(email);
                },
                
                formatDate(date) {
                    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
                    const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
                                  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
                    
                    return `${days[date.getDay()]}, ${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
                },
                
                async submitReservation() {
                    if (!this.isFormValid || this.isSubmitting) return;
                    
                    this.isSubmitting = true;
                    
                    try {
                        // Verificar que EmailJS esté disponible
                        if (typeof emailjs === 'undefined') {
                            throw new Error('EmailJS no está disponible. Por favor, recarga la página.');
                        }
                        
                        // Configuración de EmailJS
                        const serviceID = 'service_noel';
                        const templateClienteID = 'template_cliente'; // Plantilla para el CLIENTE
                        const templateRestauranteID = 'respuesta_para_restauran'; // Plantilla para el RESTAURANTE 
                        
                        // Preparar datos para los emails
                        const templateParams = {
                            to_email: this.email,
                            to_name: this.name,
                            date: this.formatDate(this.selectedDate),
                            time: this.selectedTime,
                            guests: this.guests,
                            zone: this.zone === 'terraza' ? 'Terraza' : 'Comedor Interior',
                            meal_type: this.mealType === 'lunch' ? 'Comida' : 'Cena',
                            customer_email: this.email,
                            customer_name: this.name
                        };
                        
                        console.log('Enviando emails con los siguientes datos:', templateParams);
                        
                        // Enviar email AL CLIENTE
                        const responseCliente = await emailjs.send(serviceID, templateClienteID, templateParams);
                        console.log('✅ Email enviado al cliente:', responseCliente);
                        
                        // Enviar email AL RESTAURANTE (a tu email)
                        const responseRestaurante = await emailjs.send(serviceID, templateRestauranteID, templateParams);
                        console.log('✅ Email enviado al restaurante:', responseRestaurante);
                        
                        // Mostrar modal de éxito
                        this.showSuccessModal = true;
                        
                    } catch (error) {
                        console.error('Error detallado al enviar la reserva:', error);
                        this.errorMessage = 'Hubo un problema al procesar tu reserva. Error: ' + (error.text || error.message || 'Desconocido') + '. Por favor, verifica tus credenciales de EmailJS o llama al +34 600 00 00 00.';
                        this.showErrorModal = true;
                    } finally {
                        this.isSubmitting = false;
                    }
                },
                
                closeModal() {
                    this.showSuccessModal = false;
                    // Reset form
                    this.selectedDate = null;
                    this.guests = '';
                    this.selectedTime = '';
                    this.zone = '';
                    this.name = '';
                    this.email = '';
                    this.mealType = 'lunch';
                    // Volver al mes actual
                    this.currentMonth = new Date().getMonth();
                    this.currentYear = new Date().getFullYear();
                }
            },
            mounted() {
                console.log('Vue app montada correctamente');
                this.startCarousel();
            }
        }).mount('#app');
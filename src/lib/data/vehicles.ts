import type { Vehicle } from "@/lib/types";

export const VEHICLES: Vehicle[] = [
  {
    id: "v01", marca: "Yamaha", modelo: "MT-09 SP", anio: 2024, precio: 11900, km: 2200,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "890cc 3-cyl CP3",
    color: "Icon Performance", puertas: 0, traccion: "Trasera", destacado: true, badge: "nuevo",
    descripcion: "La naked más afilada de Yamaha. Tricilíndrico CP3 de 119 CV, suspensión Öhlins de serie y electrónica completa con IMU de 6 ejes.",
    equipamiento: ["IMU 6 ejes", "Suspensión Öhlins ajustable", "Quickshifter bidireccional", "Control de tracción", "Modos Track/Sport/Street", "Pantalla TFT 5\"", "Iluminación full LED"]
  },
  {
    id: "v02", marca: "Tesla", modelo: "Model Y Performance", anio: 2024, precio: 62500, km: 3100,
    tipo: "electrico", transmision: "automatica", combustible: "Eléctrico", motor: "Dual Motor 393 kW",
    color: "Blanco Perla", puertas: 5, traccion: "AWD", destacado: true, badge: "pocas-unidades",
    descripcion: "Aceleración de 0 a 100 en 3.7 segundos, autonomía de 514 km y la red de Supercargadores Tesla. Tecnología sin compromisos.",
    equipamiento: ["Autopilot mejorado", "Techo panorámico de cristal", "Audio premium 14 altavoces", "Pantalla central 15\"", "Acceso sin llave", "Carga rápida 250 kW", "Modo perro / centinela", "Llantas 21\" Überturbine"]
  },
  {
    id: "v03", marca: "BMW", modelo: "R 1250 GS Adventure", anio: 2023, precio: 22400, km: 8500,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "1254cc Boxer ShiftCam",
    color: "Triple Black", puertas: 0, traccion: "Trasera", destacado: true, badge: null,
    descripcion: "La trail de referencia mundial. Bóxer 136 CV con ShiftCam, depósito de 30 L y la capacidad de cruzar continentes sin pestañear.",
    equipamiento: ["Modos Dynamic/Road/Rain/Enduro Pro", "Suspensión ESA semi-activa", "TFT conectado 6.5\"", "ABS Pro en curva", "Control de crucero", "Maletas aluminio", "Defensas motor"]
  },
  {
    id: "v04", marca: "Ford", modelo: "Mustang GT Premium", anio: 2024, precio: 54900, km: 4800,
    tipo: "deportivo", transmision: "manual", combustible: "Gasolina", motor: "5.0L V8 Coyote",
    color: "Naranja Twister", puertas: 2, traccion: "RWD", destacado: true, badge: "oferta",
    descripcion: "486 CV de pura emoción americana. V8 atmosférico, escape activo y modo drift. El icono que define la categoría.",
    equipamiento: ["V8 5.0L 486 CV", "Escape activo", "Modo drift", "Recaro asientos deportivos", "Frenos Brembo", "Línea Track", "Audio B&O", "Pack MagneRide"]
  },
  {
    id: "v05", marca: "Volkswagen", modelo: "Golf GTI", anio: 2023, precio: 36500, km: 22100,
    tipo: "hatchback", transmision: "manual", combustible: "Gasolina", motor: "2.0L TSI EA888",
    color: "Gris Tungsteno", puertas: 5, traccion: "FWD", destacado: true, badge: null,
    descripcion: "El hot-hatch que inventó el segmento. 245 CV, diferencial mecánico y todo el ADN GTI de 8 generaciones.",
    equipamiento: ["Diferencial mecánico VAQ", "Modo Race", "Tacto deportivo DCC", "Digital Cockpit Pro", "Faros IQ.Light Matrix", "Frenos perforados", "Travel Assist"]
  },
  {
    id: "v06", marca: "Ram", modelo: "1500 Laramie 4x4", anio: 2024, precio: 64200, km: 6700,
    tipo: "pickup", transmision: "automatica", combustible: "Gasolina", motor: "5.7L HEMI V8",
    color: "Negro Diamante", puertas: 4, traccion: "4WD", destacado: true, badge: "nuevo",
    descripcion: "Capacidad de remolque de 5.4 toneladas y cabina silenciosa como un sedán. La pickup más refinada de su clase.",
    equipamiento: ["Suspensión neumática", "Pantalla 12\" Uconnect 5", "Audio Harman Kardon 19 altavoces", "Caja RamBox", "Tracción 4x4 BorgWarner", "Asientos ventilados", "Tow Pack"]
  },
  {
    id: "v07", marca: "Honda", modelo: "Civic Touring", anio: 2023, precio: 28900, km: 15400,
    tipo: "sedan", transmision: "automatica", combustible: "Gasolina", motor: "1.5L Turbo VTEC",
    color: "Azul Sonic", puertas: 4, traccion: "FWD", destacado: false, badge: null,
    descripcion: "El sedán compacto de referencia. Tecnología Honda Sensing, eficiencia VTEC y un diseño limpio que envejece bien.",
    equipamiento: ["Honda Sensing", "Bose 12 altavoces", "Apple CarPlay inalámbrico", "Asientos calefactables", "Techo solar", "Llantas 18\""]
  },
  {
    id: "v08", marca: "BMW", modelo: "M340i xDrive", anio: 2024, precio: 71500, km: 5600,
    tipo: "sedan", transmision: "automatica", combustible: "Gasolina", motor: "3.0L B58 Twin-Scroll",
    color: "Gris M Brooklyn", puertas: 4, traccion: "AWD", destacado: true, badge: null,
    descripcion: "382 CV en un chasis xDrive perfectamente equilibrado. El acercamiento más maduro a la conducción deportiva premium.",
    equipamiento: ["M Sport Pack Plus", "Frenos M Sport", "Diferencial activo M", "Live Cockpit Professional", "Asientos M Sport", "Harman Kardon", "Adaptive Suspension", "Llantas M 19\""]
  },
  {
    id: "v09", marca: "Hyundai", modelo: "Ioniq 5 N Line", anio: 2024, precio: 47800, km: 7300,
    tipo: "electrico", transmision: "automatica", combustible: "Eléctrico", motor: "Dual Motor 239 kW",
    color: "Cyber Gray", puertas: 5, traccion: "AWD", destacado: true, badge: null,
    descripcion: "Diseño retrofuturista que rompe moldes. Carga al 80% en 18 minutos y carrocería sobre plataforma 800V dedicada.",
    equipamiento: ["Plataforma 800V", "V2L bidirectional", "Bose Premium", "Asientos relajación", "Tinte solar", "Pantalla dual 12.3\"", "BlueLink Connect"]
  },
  {
    id: "v10", marca: "Honda", modelo: "Africa Twin Adventure Sports", anio: 2023, precio: 16200, km: 12800,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "1084cc Paralelo Twin",
    color: "Pearl Glare White", puertas: 0, traccion: "Trasera", destacado: false, badge: null,
    descripcion: "Trail con ADN Dakar. 102 CV, suspensión Showa de largo recorrido y 24.8 L de depósito para los viajes que no terminan donde acaba el asfalto.",
    equipamiento: ["Suspensión Showa EERA", "Cambio DCT opcional", "Cornering ABS", "Cruise control", "Pantalla táctil 6.5\"", "Apple CarPlay & Android Auto", "Modos off-road"]
  },
  {
    id: "v11", marca: "Ducati", modelo: "Monster SP", anio: 2024, precio: 17800, km: 4200,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "937cc Testastretta 11°",
    color: "Livery MotoGP", puertas: 0, traccion: "Trasera", destacado: false, badge: "nuevo",
    descripcion: "La naked italiana en su versión más afilada. Suspensión Öhlins, frenos Brembo Stylema y escape Termignoni. Italia, en estado puro.",
    equipamiento: ["Öhlins ajustable", "Frenos Brembo Stylema", "Escape Termignoni", "Quickshifter Up&Down", "Modos Sport/Touring/Urban", "TFT 4.3\""]
  },
  {
    id: "v12", marca: "Chevrolet", modelo: "Camaro 2SS", anio: 2023, precio: 44900, km: 18900,
    tipo: "deportivo", transmision: "manual", combustible: "Gasolina", motor: "6.2L LT1 V8",
    color: "Amarillo Bright", puertas: 2, traccion: "RWD", destacado: false, badge: "oferta",
    descripcion: "455 CV de V8 atmosférico, transmisión manual de 6 marchas y la rivalidad histórica con el Mustang. Pura escuela americana.",
    equipamiento: ["V8 6.2L LT1", "Magnetic Ride Control", "Recaro performance", "Brembo 4 pistones", "Heads-up display", "Bose Premium"]
  },
  {
    id: "v13", marca: "Kawasaki", modelo: "Z900 Performance", anio: 2024, precio: 11200, km: 3100,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "948cc 4-cyl en línea",
    color: "Metallic Spark Black", puertas: 0, traccion: "Trasera", destacado: false, badge: null,
    descripcion: "La naked japonesa de 4 cilindros. 125 CV, modos de conducción integrados y un sonido a 14.000 rpm que justifica todo.",
    equipamiento: ["Modos Sport/Road/Rain", "Control de tracción KTRC", "Pantalla TFT conectada", "Suspensión Showa", "Quickshifter opcional", "ABS"]
  },
  {
    id: "v14", marca: "Nissan", modelo: "Frontier PRO-4X", anio: 2023, precio: 39800, km: 24500,
    tipo: "pickup", transmision: "automatica", combustible: "Diésel", motor: "2.3L Twin Turbo",
    color: "Rojo Lava", puertas: 4, traccion: "4WD", destacado: false, badge: null,
    descripcion: "Pickup mediana con espíritu off-road. Bloqueo trasero, amortiguadores Bilstein y modos de tracción dedicados.",
    equipamiento: ["Bloqueo diferencial trasero", "Bilstein off-road", "Hill Descent Control", "Crawl Control", "Cámara 360° Trail", "Tow Pack 3.5T"]
  },
  {
    id: "v15", marca: "Mercedes-Benz", modelo: "EQE 350+", anio: 2024, precio: 78900, km: 3800,
    tipo: "sedan", transmision: "automatica", combustible: "Eléctrico", motor: "EQ 215 kW",
    color: "Negro Obsidiana", puertas: 4, traccion: "RWD", destacado: false, badge: "pocas-unidades",
    descripcion: "Lujo silencioso eléctrico. Autonomía WLTP de 660 km, cabina con MBUX Hyperscreen e ingeniería puramente eléctrica.",
    equipamiento: ["MBUX Hyperscreen 56\"", "Aire interior HEPA", "Suspensión Airmatic", "Burmester 3D 17 altavoces", "Carga DC 170 kW", "Asientos eléctricos masaje"]
  },
  {
    id: "v16", marca: "Mini", modelo: "Cooper S 5 puertas", anio: 2023, precio: 31500, km: 14200,
    tipo: "hatchback", transmision: "automatica", combustible: "Gasolina", motor: "2.0L TwinPower",
    color: "British Racing Green", puertas: 5, traccion: "FWD", destacado: false, badge: null,
    descripcion: "Go-kart feeling con un toque de practicidad. 178 CV, manejo telepático y la personalidad icónica de Mini.",
    equipamiento: ["Mini Yours interior", "Pantalla circular OLED 9.4\"", "Harman Kardon", "Modos Mid/Sport/Green", "Faros Union Jack LED", "Llantas 18\""]
  },
  {
    id: "v17", marca: "Porsche", modelo: "718 Cayman GT4", anio: 2022, precio: 124500, km: 12300,
    tipo: "deportivo", transmision: "manual", combustible: "Gasolina", motor: "4.0L Atmos 6-cyl",
    color: "Rojo Carmín", puertas: 2, traccion: "RWD", destacado: true, badge: null,
    descripcion: "Motor central atmosférico de 420 CV. Bancada del 911 GT3, caja manual de 6 y aerodinámica de circuito. Una herramienta.",
    equipamiento: ["6-cyl atmosférico GT3", "Caja manual 6 marchas", "PCCB cerámicos", "Pack Sport Chrono", "Race-Tex interior", "Llantas GT 20\"", "Pack peso reducido"]
  },
  {
    id: "v18", marca: "Triumph", modelo: "Tiger 900 Rally Pro", anio: 2024, precio: 15600, km: 5900,
    tipo: "moto", transmision: "manual", combustible: "Gasolina", motor: "888cc T-plane Triple",
    color: "Matt Khaki Green", puertas: 0, traccion: "Trasera", destacado: true, badge: "nuevo",
    descripcion: "Trail británica de carácter. Tricilíndrico T-plane de 108 CV, suspensión Showa de 240 mm y la fiabilidad probada en el Dakar.",
    equipamiento: ["6 modos riding", "Showa 240mm recorrido", "Brembo Stylema", "Control crucero adaptativo", "TFT 7\" conectado", "Cornering ABS Optimized", "Pack Rally"]
  }
];

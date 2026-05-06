import React from 'react';
import Link from 'next/link';

const PrivacyPolicy = () => {
  return (
    <div className="bg-white text-black p-6 md:p-12 lg:px-24 min-h-screen font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Título principal */}
        <h1 className="text-xl md:text-[22px] font-bold mb-6 tracking-wide uppercase">
          POLITICA DE PRIVACIDAD ISSSSPENET MOVIL
        </h1>

        {/* Párrafo introductorio */}
        <p className="text-[14px] md:text-[15px] leading-relaxed mb-6">
          El Instituto de Seguridad y Servicios Sociales para los Servidores Públicos del Estado de Aguascalientes (ISSSSPEA){' '}
          <Link href="https://www.isssspea.gob.mx" className="text-inherit no-underline hover:underline">
            https://www.isssspea.gob.mx
          </Link>{' '}
          es el desarrollador de ISSSSPENET MOVIL, con el objetivo de que los servidores públicos del Estado de Aguascalientes
          puedan realizar consultas y tramites referentes a sus prestaciones de seguridad y servicios sociales desde su dispositivo móvil.
        </p>

        {/* Subtítulo */}
        <h2 className="text-[14px] md:text-[15px] font-bold mb-4 ml-4 md:ml-8">
          Seguridad de los datos proporcionados:
        </h2>

        {/* Listas de información */}
        <div className="ml-8 md:ml-16 space-y-4 text-[14px] md:text-[15px]">
          
          {/* Inciso A */}
          <div className="flex items-start">
            <span className="text-rose-600 font-bold mr-1">A.</span>
            <p>No se comparten datos con terceros.</p>
          </div>

          {/* Inciso B */}
          <div>
            <div className="flex items-start mb-2">
              <span className="text-rose-600 font-bold mr-1">B.</span>
              <p>Los datos que podría recopilar esta app son:</p>
            </div>

            <ul className="ml-6 space-y-2">
              {/* Mensajes */}
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Mensajes</span>
                </div>
                <ul className="ml-8 mt-2 space-y-2">
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Correos electrónicos para Funciones de la app, Estadísticas y Administración de la cuenta.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Otros mensajes desde la app para Funciones de la app y Administración de la cuenta.</span>
                  </li>
                </ul>
              </li>

              {/* Información personal */}
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Información personal</span>
                </div>
                <ul className="ml-8 mt-2 space-y-2">
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Nombre para Funciones de la app, Estadísticas y Administración de la cuenta</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Dirección de correo electrónico para Funciones de la app, Estadísticas y Administración de la cuenta</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>IDs de usuario para Funciones de la app, Estadísticas y Administración de la cuenta</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Número de teléfono para Funciones de la app y Estadísticas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Domicilio para Funciones de la app y Administración de la cuenta</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                    <span>Cuenta CLABE para Funciones de la app y Administración de la cuenta</span>
                  </li>
                </ul>
              </li>

              {/* Información y rendimiento */}
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Información y rendimiento de la app</span>
                </div>
                <ul className="ml-8 mt-2 space-y-2">
                  {[
                    "Registros de fallas para Estadísticas",
                    "Diagnóstico para Estadísticas",
                    "Otros datos de rendimiento de la app para Estadísticas"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>

              {/* Actividad y otros */}
              <li className="flex items-start">
                <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                <span><span className="font-medium">Actividad en la app:</span> Interacciones en la app para Estadísticas</span>
              </li>
              <li className="flex items-start">
                <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                <span><span className="font-medium">Dispositivo u otros IDs</span> para estadísticas</span>
              </li>
              <li className="flex items-start">
                <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                <span><span className="font-medium">Ubicación</span> aproximada y Ubicación precisa</span>
              </li>
            </ul>
          </div>

          {/* Inciso C */}
          <div>
            <div className="flex items-start mb-2 mt-4">
              <span className="text-rose-600 font-bold mr-1">C.</span>
              <p>Prácticas de seguridad:</p>
            </div>
            <ul className="ml-6 space-y-4">
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Privacidad de la información</span>
                </div>
                <p className="ml-8 mt-1 text-gray-700">Estrictamente la información procesada y recopilada es utilizada para poder identificar el usuario y el tipo de consulta o tramite que desea realizar.</p>
              </li>
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Los datos no están encriptados</span>
                </div>
                <p className="ml-8 mt-1 text-gray-700">Tus datos no se transfieren mediante una conexión segura.</p>
              </li>
              <li>
                <div className="flex items-start">
                  <span className="text-rose-600 mr-2 text-lg leading-none mt-[1px]">○</span>
                  <span className="font-medium">Puedes solicitar que se borren los datos</span>
                </div>
                <p className="ml-8 mt-1 text-gray-700">Ofrecemos una forma de solicitar que se borren los datos.</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Pie de página */}
        <p className="text-[14px] md:text-[15px] leading-relaxed mt-10 mb-4 border-t pt-6">
          Para consultas sobre temas de privacidad o envió de consultas, favor de dirigirse a la Coordinación de informática del ISSSSPEA en el teléfono{' '}
          <span className="font-semibold">4499102087</span> o al correo{' '}
          <a href="mailto:soporte@isssspea.gob.mx" className="text-blue-700 hover:underline">
            soporte@isssspea.gob.mx
          </a>
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
import { Topic, TopicCategory } from './types';

// Helper to generate placeholder content
const lorem = (topicName: string) => `
## Introducción a ${topicName}

Este contenido es un marcador de posición para la estructura del temario oficial. En una aplicación real, aquí iría el texto completo extraído de la normativa vigente.

### Puntos Clave
* Conceptos fundamentales de ${topicName}.
* Normativa aplicable.
* Procedimientos administrativos relacionados.

> Nota: Recuerda contrastar esta información con el BOE/BOCM oficial.
`;

const realTema1Content = `
## 1.1 Estructura y contenido
La Constitución española de 1978 fue aprobada por las Cortes y ratificada por el pueblo español el 6 de diciembre de 1978, entrando en vigor el 29 de diciembre del mismo año.

**Estructura:**
* **Preámbulo**: Declaración de intenciones (sin fuerza jurídica directa).
* **Título Preliminar**: Artículos 1-9.
* **10 Títulos numerados**.
* **169 Artículos** en total.
* **Disposiciones**: 4 Adicionales, 9 Transitorias, 1 Derogatoria, 1 Final.

## 1.2 Título preliminar
Establece los principios fundamentales del Estado:
* **Art. 1**: España se constituye en un Estado social y democrático de Derecho. La soberanía reside en el pueblo. La forma política es la Monarquía Parlamentaria.
* **Art. 2**: Unidad de la Nación y derecho a la autonomía.
* **Art. 3**: El castellano es la lengua oficial.
* **Art. 6**: Partidos políticos.
* **Art. 8**: Fuerzas Armadas.

## 1.3 Derechos y deberes fundamentales
Regulados en el Título I (Arts. 10-55).
* **Art. 14**: Igualdad ante la ley.
* **Sección 1ª**: Derechos fundamentales y libertades públicas (Arts. 15-29). Especial protección.
* **Sección 2ª**: Derechos y deberes de los ciudadanos.

## 1.4 La protección de la salud en la Constitución
**Artículo 43**:
1. Se reconoce el derecho a la protección de la salud.
2. Compete a los poderes públicos organizar y tutelar la salud pública a través de medidas preventivas y de las prestaciones y servicios necesarios.
`;

// Map IDs to Categories based on prompt
const getCategory = (id: number): TopicCategory => {
  if ([27, 28, 29, 30].includes(id)) return TopicCategory.IT;
  // Overlapping logic from prompt (Topic 4 is in both lists in prompt, usually Legal/Org mix. Assigned to Org per context)
  if ([4, 5, 8, 12, 20, 21, 22, 25, 26, 31].includes(id)) return TopicCategory.SERMAS;
  if ([1, 2, 3, 6, 7, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 23, 24].includes(id)) return TopicCategory.LEGAL;
  return TopicCategory.OTHER;
};

export const TOPICS: Topic[] = [
  { id: 1, title: "La Constitución Española de 1978", category: TopicCategory.LEGAL, subtopics: [{ id: '1.1', title: 'Contenido Completo', content: realTema1Content }] },
  { id: 2, title: "Estatuto de Autonomía de la Comunidad de Madrid", category: TopicCategory.LEGAL, subtopics: [{ id: '2.1', title: 'Estructura y contenido', content: lorem("Estatuto de Autonomía") }] },
  { id: 3, title: "Ley de Gobierno y Administración de la CM", category: TopicCategory.LEGAL, subtopics: [{ id: '3.1', title: 'Gobierno y Consejerías', content: lorem("Gobierno CM") }] },
  { id: 4, title: "Ley General de Sanidad (14/1986)", category: TopicCategory.SERMAS, subtopics: [{ id: '4.1', title: 'Sistema Nacional de Salud', content: lorem("Ley General de Sanidad") }] },
  { id: 5, title: "Ley de Ordenación Sanitaria de la CM (12/2001)", category: TopicCategory.SERMAS, subtopics: [{ id: '5.1', title: 'Servicio Madrileño de Salud', content: lorem("LOSCAM") }] },
  { id: 6, title: "Violencia de Género e Igualdad", category: TopicCategory.LEGAL, subtopics: [{ id: '6.1', title: 'Ley Orgánica 1/2004', content: lorem("Violencia de Género") }] },
  { id: 7, title: "Cohesión y Calidad del SNS", category: TopicCategory.LEGAL, subtopics: [{ id: '7.1', title: 'Ley 16/2003', content: lorem("Cohesión SNS") }] },
  { id: 8, title: "Modalidades de asistencia sanitaria", category: TopicCategory.SERMAS, subtopics: [{ id: '8.1', title: 'Atención Primaria y Especializada', content: lorem("Asistencia Sanitaria") }] },
  { id: 9, title: "Régimen Jurídico del Sector Público", category: TopicCategory.LEGAL, subtopics: [{ id: '9.1', title: 'Ley 40/2015', content: lorem("Régimen Jurídico") }] },
  { id: 10, title: "Procedimiento Administrativo Común (I)", category: TopicCategory.LEGAL, subtopics: [{ id: '10.1', title: 'Ley 39/2015: Interesados', content: lorem("PAC I") }] },
  { id: 11, title: "Procedimiento Administrativo Común (II)", category: TopicCategory.LEGAL, subtopics: [{ id: '11.1', title: 'Ley 39/2015: Actos y Recursos', content: lorem("PAC II") }] },
  { id: 12, title: "Buen gobierno y profesionalización SERMAS", category: TopicCategory.SERMAS, subtopics: [{ id: '12.1', title: 'Ley 11/2017', content: lorem("Profesionalización") }] },
  { id: 13, title: "Prevención de Riesgos Laborales", category: TopicCategory.LEGAL, subtopics: [{ id: '13.1', title: 'Ley 31/1995', content: lorem("PRL") }] },
  { id: 14, title: "Estatuto Básico del Empleado Público", category: TopicCategory.LEGAL, subtopics: [{ id: '14.1', title: 'TREBEP', content: lorem("EBEP") }] },
  { id: 15, title: "Estatuto Marco (I): Clasificación", category: TopicCategory.LEGAL, subtopics: [{ id: '15.1', title: 'Ley 55/2003', content: lorem("Estatuto Marco I") }] },
  { id: 16, title: "Estatuto Marco (II): Provisión y Retribuciones", category: TopicCategory.LEGAL, subtopics: [{ id: '16.1', title: 'Carrera y sueldo', content: lorem("Estatuto Marco II") }] },
  { id: 17, title: "Estatuto Marco (III): Situaciones y Régimen", category: TopicCategory.LEGAL, subtopics: [{ id: '17.1', title: 'Situaciones administrativas', content: lorem("Estatuto Marco III") }] },
  { id: 18, title: "Protección a la infancia", category: TopicCategory.LEGAL, subtopics: [{ id: '18.1', title: 'Ley Orgánica 8/2021', content: lorem("Protección Infancia") }] },
  { id: 19, title: "Ley General de la Seguridad Social", category: TopicCategory.LEGAL, subtopics: [{ id: '19.1', title: 'Afiliación y Cotización', content: lorem("Seguridad Social") }] },
  { id: 20, title: "Documentación administrativa y clínica", category: TopicCategory.SERMAS, subtopics: [{ id: '20.1', title: 'Historia Clínica', content: lorem("Documentación") }] },
  { id: 21, title: "Servicio de Admisión", category: TopicCategory.SERMAS, subtopics: [{ id: '21.1', title: 'Gestión de pacientes', content: lorem("Admisión") }] },
  { id: 22, title: "Información y Atención al Ciudadano", category: TopicCategory.SERMAS, subtopics: [{ id: '22.1', title: 'Canales de atención', content: lorem("Atención Ciudadano") }] },
  { id: 23, title: "Protección de Datos (RGPD)", category: TopicCategory.LEGAL, subtopics: [{ id: '23.1', title: 'Reglamento UE 2016/679', content: lorem("RGPD") }] },
  { id: 24, title: "Contratos del Sector Público", category: TopicCategory.LEGAL, subtopics: [{ id: '24.1', title: 'Ley 9/2017', content: lorem("Contratos") }] },
  { id: 25, title: "Los Centros Hospitalarios", category: TopicCategory.SERMAS, subtopics: [{ id: '25.1', title: 'Estructura Gerencia', content: lorem("Hospitales") }] },
  { id: 26, title: "Plataformas informáticas SERMAS", category: TopicCategory.SERMAS, subtopics: [{ id: '26.1', title: 'Cibeles y HCE', content: lorem("Informática SERMAS") }] },
  { id: 27, title: "Windows 10", category: TopicCategory.IT, subtopics: [{ id: '27.1', title: 'Entorno gráfico', content: lorem("Windows 10") }] },
  { id: 28, title: "Word 2016", category: TopicCategory.IT, subtopics: [{ id: '28.1', title: 'Procesador de textos', content: lorem("Word 2016") }] },
  { id: 29, title: "Excel 2016", category: TopicCategory.IT, subtopics: [{ id: '29.1', title: 'Hojas de cálculo', content: lorem("Excel 2016") }] },
  { id: 30, title: "Redes e Internet", category: TopicCategory.IT, subtopics: [{ id: '30.1', title: 'Correo y Navegadores', content: lorem("Internet") }] },
  { id: 31, title: "Administración Electrónica en CM", category: TopicCategory.SERMAS, subtopics: [{ id: '31.1', title: 'Servicios telemáticos', content: lorem("e-Admin") }] },
];
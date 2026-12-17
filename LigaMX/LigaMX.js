// nba.js
// Módulo ES: ejemplo de uso de sports_tl.js para la NBA.

import { createYearHeaderRow, createStageRows } from '../sports_tl.js';

/**
 * Genera la fila de años de la NBA en el <thead> y <tfoot> de
 * la tabla con id "table_timeline".
 *
 * @returns {HTMLTableRowElement} La fila creada.
 */
export function initLigaMXTableYears() {
  return createYearHeaderRow([
    { startYear: "Previo", endYear: "Previo" },
    { startYear: 1922, endYear: 1969, columns: 2 },
    { startYear: 1970, endYear: 1970, columns: 3 },
    { startYear: 1971, endYear: 1985, columns: 2 },
  ]);
}

export function initLigaMXTableData() {
  return createStageRows([
    {
      className: 'lmx_america top1',
      classNameInf: 'lmx_america',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Nacional', cols: 2, rows: 2 }] },
        {
          superior: [
            { cols: 4 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
          ],
          inferior: [{ texto: 'América (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 4 },
          ],
          inferior: [{ texto: 'América (Cd. de México)', cols: 8 }]
        },
        { superior: [{ className: 'fila1 top1', cols: 2, rows: 2 }] },
        {
          superior: [{
            texto: 'América (Cd. de México)',
            cols: 6, rows: 2
          }]
        },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 4 },
            { texto: '◆', cols: 2 },
          ],
          inferior: [{ texto: 'América (Cd. de México)', cols: 8 }]
        },
        {
          superior: [{
            className: 'lmx_america_chgname',
            texto: 'Cremas de América (Cd. de México)',
            cols: 8, rows: 2
          }]
        },
        {
          veces: 2, superior: [{
            texto: 'Cremas de América (Cd. de México)',
            cols: 10, rows: 2
          }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 4 },
          ],
          inferior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10 }]
        },
        { superior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10, rows: 2 }] },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10 }]
        },
        { superior: [{ texto: 'Cremas de América (Cd. de México)', cols: 7, rows: 2 }] },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 4 },
            { texto: '◆', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10 }]
        },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 8 },
          ],
          inferior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10 }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
          ],
          inferior: [{ texto: 'Cremas de América (Cd. de México)', cols: 10 }]
        },
      ]
    },
    {
      className: 'lmx_asturias top2',
      classNameInf: 'lmx_asturias',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Mexicana', cols: 2, rows: 2 }] },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 6 }
          ],
          inferior: [{ texto: 'Asturias (Cd. de México)', cols: 8 }]
        },
        { superior: [{ texto: 'Asturias (Cd. de México)', cols: 8, rows: 2 }] },
        { superior: [{ className: 'fila2', cols: 2, rows: 2 }] },
        {
          superior: [
            { cols: 4 },
            { texto: '★◆', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{ texto: 'Asturias (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 2 },
            { texto: '★◆', cols: 2 },
            { texto: '◆', cols: 2 },
          ],
          inferior: [{ texto: 'Asturias (Cd. de México)', cols: 10 }]
        },
        {
          superior: [
            { texto: '◆', cols: 2 },
            { cols: 2 },
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Asturias (Cd. de México)', cols: 10 }]
        },
        { superior: [{ texto: 'Asturias (Cd. de México)', cols: 10, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila2', cols: 51, rows: 2 }] },
        { superior: [{ className: 'fila2', cols: 6, rows: 2 }] }
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Mexicana', cols: 2 }] },
        {
          veces: 2, superior: [{
            className: 'lmx_mexico',
            texto: 'Club México (Cd. de México)',
            cols: 8
          }]
        },
        { superior: [{ className: 'fila1', cols: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 2 }] },
        {
          superior: [{
            className: 'lmx_mexico',
            texto: 'Club México (Cd. de México)',
            cols: 6
          }]
        },
        { superior: [{ cols: 16 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'fila2 top2',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Mexicana', cols: 2 }] },
        {
          veces: 2,
          superior: [{
            className: 'lmx_germania',
            texto: 'Germania FV (Cd. de México)',
            cols: 8
          }]
        },
        { superior: [{ cols: 2 }] },
        {
          superior: [{
            className: 'lmx_germania',
            texto: 'Germania FV (Cd. de México)',
            cols: 4
          }]
        },
        { superior: [{ cols: 20 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'fila1 top1',
      classNameInf: 'fila1',
      etapas: [
        { superior: [{ cols: 2, rows: 2 }] },
        {
          superior: [{ className: 'lmx_marte', texto: 'Guerra y Marina', cols: 2 }],
          inferior: [{ className: 'lmx_marte', texto: '(Cd. de México)', cols: 2 }]
        },
        {
          superior: [{
            className: 'lmx_marte lmx_marte_chgname',
            texto: 'Son-Sin',
            cols: 2
          }],
          inferior: [{
            className: 'lmx_marte lmx_marte_chgname',
            texto: '(Cd. de México)',
            cols: 2
          }]
        },
        { superior: [{ cols: 8, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_marte', texto: '★', cols: 2 },
            { className: 'lmx_marte', cols: 2 }
          ],
          inferior: [{
            className: 'lmx_marte',
            texto: 'Marte (Cd. de México)',
            cols: 4
          }],
        },
        { superior: [{ cols: 2, rows: 2 }] },
        {
          superior: [{
            className: 'lmx_marte',
            texto: 'Marte (Cd. de México)',
            cols: 4, rows: 2
          }]
        },
        {
          superior: [{
            className: 'noLiga',
            texto: '(Ligas regionales DF)',
            cols: 8, rows: 2
          }]
        },
        {
          superior: [{
            className: 'lmx_marte',
            texto: 'Marte (Cd. de México)',
            cols: 8, rows: 2
          }]
        },
        {
          superior: [
            { className: 'lmx_marte', cols: 2 },
            { className: 'lmx_marte', texto: '★', cols: 2 },
            { className: 'lmx_marte', cols: 4 },
          ],
          inferior: [{ className: 'lmx_marte', texto: 'Marte (Cd. de México)', cols: 8 }]
        },
        {
          veces: 2, superior: [{
            className: 'lmx_marte',
            texto: 'Marte (Cd. de México)',
            cols: 8, rows: 2
          }]
        },
        {
          superior: [
            {
              className: 'lmx_marte lmx_marte_chgname',
              texto: '★', cols: 2
            },
            { className: 'lmx_marte', cols: 2 }
          ],
          inferior: [{
            className: 'lmx_marte lmx_marte_chgname',
            texto: 'Marte (Cuernavaca)',
            cols: 4
          }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 3, rows: 2 }] },
        { superior: [{ cols: 50, rows: 2 }] },
        { superior: [{ cols: 8, rows: 2 }] }
      ]
    },
    {
      className: 'lmx_necaxa top2',
      classNameInf: 'lmx_necaxa',
      etapas: [
        {
          superior: [{ className: 'noLiga', texto: 'Liga Nacional', cols: 2 }],
          inferior: [{ className: 'noLiga', texto: 'Liga Mexicana', cols: 2 }],
        },
        {
          superior: [{
            className: 'lmx_lyf',
            texto: 'Luz y Fuerza del Centro (Cd. de México)',
            cols: 2
          }],
          inferior: [{
            className: 'lmx_tranvias',
            texto: 'Tranvías (Cd. de México)',
            cols: 2
          }],
        },
        { superior: [{ texto: 'Necaxa (Cd. de México)', cols: 6, rows: 2 }] },
        { superior: [{ texto: 'Necaxa (Cd. de México)', cols: 8, rows: 2 }] },
        { superior: [{ className: 'fila2 top2', cols: 2, rows: 2 }] },
        {
          superior: [
            { cols: 2 },
            { texto: '★◆', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{ texto: 'Necaxa (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { className: 'lmx_necaxa_changename', texto: '◆', cols: 2 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{
            className: 'lmx_necaxa_changename',
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 8
          }]
        },
        {
          superior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 8, rows: 2
          }]
        },
        {
          superior: [{ className: 'noLiga', texto: 'Liga Menor', cols: 14, rows: 2 }]
        },
        {
          superior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 12, rows: 2
          }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '◆', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 12
          }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '◆', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 10
          }]
        },
        {
          superior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 9, rows: 2
          }]
        },
        {
          superior: [{
            className: 'lmx_atlesp',
            texto: 'Toros del Atlético Español (Cd. de México)',
            cols: 10, rows: 2
          }]
        },
        {
          superior: [{
            className: 'lmx_atlesp',
            texto: 'Toros del Atlético Español (Cd. de México)',
            cols: 12, rows: 2
          }]
        },
        {
          superior: [{
            texto: 'Electricistas de Necaxa (Cd. de México)',
            cols: 6, rows: 2
          }]
        },
      ]
    },
    {
      className: 'lmx_espana top1',
      classNameInf: 'lmx_espana',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Nacional', cols: 2, rows: 2 }] },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{ texto: 'RC España (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '★', cols: 2 },
          ],
          inferior: [{ texto: 'RC España (Cd. de México)', cols: 8 }]
        },
        { superior: [{ className: 'fila1', cols: 2, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 2, rows: 2 }] },
        { superior: [{ texto: 'RC España (Cd. de México)', cols: 6, rows: 2 }] },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{ texto: 'RC España (Cd. de México)', cols: 6 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
            { texto: '★', cols: 2 },
          ],
          inferior: [{ texto: 'RC España (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{ texto: 'RC España (Cd. de México)', cols: 8 }]
        },
        { superior: [{ texto: 'RC España (Cd. de México)', cols: 8, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila1', cols: 51, rows: 2 }] },
        { superior: [{ className: 'fila1', cols: 6, rows: 2 }] },
      ]
    },
    {
      className: 'fila2 top2',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Nacional', cols: 2 }] },
        { superior: [{ cols: 2 }] },
        {
          veces: 2,
          superior: [{
            className: 'lmx_aurrera',
            texto: 'Aurrerá (Cd. de México)',
            cols: 6
          }]
        },
        { superior: [{ cols: 4 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Nacional', cols: 2 }] },
        { superior: [{ cols: 2 }] },
        {
          superior: [{
            className: 'lmx_reforma',
            texto: 'Reforma AC (Cd. de México)',
            cols: 2
          }]
        },
        { superior: [{ cols: 14 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'lmx_atlante top2',
      classNameInf: 'lmx_atlante',
      etapas: [
        { superior: [{ className: 'fila2', cols: 14, rows: 2 }] },
        {
          superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 4, rows: 2
          }]
        },
        { superior: [{ className: 'fila2 top2', cols: 2, rows: 2 }] },
        {
          superior: [
            { texto: '★', cols: 2 },
            { cols: 6 }
          ],
          inferior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 8
          }],
        },
        {
          superior: [
            {
              texto: 'Potros de Hierro del Atlante (Cd. de México)',
              cols: 10, rows: 2
            }]
        },
        {
          superior: [
            { texto: '★', cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 8
          }],
        },
        {
          superior: [
            { cols: 4 },
            { texto: '★', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 10
          }],
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 6 }
          ],
          inferior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 12
          }],
        },
        {
          veces: 2, superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 12, rows: 2
          }]
        },
        {
          superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 11, rows: 2
          }]
        },
        {
          superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 8, rows: 2
          }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        {
          superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 12, rows: 2
          }]
        },
        {
          superior: [{
            texto: 'Potros de Hierro del Atlante (Cd. de México)',
            cols: 4, rows: 2
          }]
        },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        {
          superior: [{
            className: 'lmx_leones',
            texto: 'Leones Obras Públicas (Cd. de México)',
            cols: 4
          }]
        },
        { superior: [{ cols: 20 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'fila2 top2',
      etapas: [
        { superior: [{ className: 'noLiga', texto: 'Liga Veracruzana', cols: 20, rows: 2 }] },
        {
          superior: [{
            className: 'lmx_veracruz',
            texto: 'Veracruz Sporting Club',
            cols: 4, rows: 2
          }]
        },
        { superior: [{ className: 'noLiga', texto: 'Liga Veracruzana', cols: 20, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_veracruz', cols: 4 },
            { className: 'lmx_veracruz', texto: '★', cols: 2 },
            { className: 'lmx_veracruz', cols: 2 },
            { className: 'lmx_veracruz', texto: '◆', cols: 2 },
            { className: 'lmx_veracruz', cols: 2 },
          ],
          inferior: [{
            className: 'lmx_veracruz lmx_veracruz_top',
            texto: 'Tiburones Rojos del Veracruz',
            cols: 12, rows: 3
          }]
        },
        {
          superior: [
            { className: 'lmx_veracruz', texto: '★', cols: 2 },
            { className: 'lmx_veracruz', cols: 4 }
          ],
          inferior: [{
            className: 'lmx_veracruz lmx_veracruz_top',
            texto: 'Tiburones Rojos del Veracruz',
            cols: 6, rows: 3
          }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 4 }] },
        { superior: [{ cols: 16, rows: 4 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6, rows: 4 }] },
        {
          superior: [{
            className: 'lmx_veracruz',
            texto: 'Tiburones Rojos del Veracruz',
            cols: 10, rows: 4
          }]
        },
        {
          superior: [{
            className: 'lmx_veracruz',
            texto: 'Tiburones Rojos del Veracruz',
            cols: 11, rows: 4
          }]
        },
        {
          superior: [{
            className: 'lmx_veracruz',
            texto: 'Tiburones Rojos del Veracruz',
            cols: 10, rows: 4
          }]
        },
        {
          superior: [
            { className: 'noLiga', texto: 'Tiburones Rojos de Veracruz', cols: 11 },
            { className: 'noLiga noLiga_chgname', texto: 'Aguiluchos de Yucatán', cols: 1 }
          ],
          inferior: [{ className: 'noLiga noLiga_top', texto: '2da. División', cols: 12, rows: 3 }]
        },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        {
          superior: [
            {
              className: 'noLiga_right',
              texto: 'Iberia (Córdoba) / España (Veracruz)',
              cols: 44
            }],
          inferior: [
            {
              className: 'noLiga_right noLiga_top',
              texto: '(Liga Veracruzana)',
              cols: 44
            }]
        }
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 14 }] },
        {
          superior: [{
            className: 'lmx_euzkadi',
            texto: 'Euzkadi (Cd. de México)',
            cols: 2
          }]
        },
        { superior: [{ cols: 8 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: 'Liga Veracruzana', cols: 16, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_moctezuma', cols: 4 },
            { className: 'lmx_moctezuma', texto: '◆', cols: 2 },
            { className: 'lmx_moctezuma', cols: 4 },
          ],
          inferior: [{ className: 'lmx_moctezuma', texto: 'Moctezuma (Orizaba)', cols: 10 }]
        },
        {
          superior: [
            { className: 'lmx_moctezuma', cols: 2 },
            { className: 'lmx_moctezuma', texto: '◆', cols: 2 },
            { className: 'lmx_moctezuma', cols: 2 },
          ],
          inferior: [{ className: 'lmx_moctezuma', texto: 'Moctezuma (Orizaba)', cols: 6 }]
        },
        {
          superior: [{
            className: 'lmx_moctezuma',
            texto: 'Moctezuma (Orizaba)',
            cols: 4, rows: 2
          }]
        },
        { superior: [{ className: 'linea_div', cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6, rows: 2 }] },
        { superior: [{ cols: 51, rows: 2 }] },
        { superior: [{ cols: 12, rows: 2 }] },
      ]
    },
    {
      className: 'lmx_atlas top1',
      classNameInf: 'lmx_atlas',
      etapas: [
        {
          superior: [
            {
              className: 'noLiga',
              texto: 'Atlas (Guadalajara)',
              cols: 38
            }],
          inferior: [
            {
              className: 'noLiga noLiga_top',
              texto: '(Liga Occidental)',
              cols: 38
            }
          ]
        },
        {
          superior: [{
            className: 'lmx_seljalisco',
            texto: 'Selección Jalisco (Guadalajara)',
            cols: 6, rows: 8
          }]
        },
        {
          superior: [
            { cols: 4 },
            { texto: '◆', cols: 2 },
            { cols: 4 },
          ],
          inferior: [
            { texto: 'Zorros de Atlas (Guadalajara)', cols: 10 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 6 }
          ],
          inferior: [
            { texto: 'Zorros de Atlas (Guadalajara)', cols: 12 }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        { superior: [{ texto: 'Zorros de Atlas (Guadalajara)', cols: 10, rows: 2 }] },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 8 },
          ],
          inferior: [{ texto: 'Zorros de Atlas (Guadalajara)', cols: 12 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 7 },
          ],
          inferior: [{ texto: 'Zorros de Atlas (Guadalajara)', cols: 11 }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        { superior: [{ texto: 'Zorros de Atlas (Guadalajara)', cols: 12, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        { superior: [{ texto: 'Zorros de Atlas (Guadalajara)', cols: 12, rows: 2 }] },
      ]
    },
    {
      className: 'lmx_chivas top2',
      classNameInf: 'lmx_chivas',
      etapas: [
        {
          superior: [
            {
              className: 'noLiga',
              texto: 'Guadalajara',
              cols: 38
            }],
          inferior: [
            {
              className: 'noLiga noLiga_top',
              texto: '(Liga Occidental)',
              cols: 38
            }],
        },
        {
          veces: 2, superior: [
            { texto: 'Chivas Rayadas de Guadalajara', cols: 12, rows: 2 }
          ]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
          ],
          inferior: [{ texto: 'Chivas Rayadas de Guadalajara', cols: 10 }]
        },
        {
          superior: [
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { texto: '◆', cols: 2 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{ texto: 'Chivas Rayadas de Guadalajara', cols: 12 }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '★◆', cols: 2 },
            { cols: 1 }
          ],
          inferior: [
            { texto: 'Chivas Rayadas de Guadalajara', cols: 9 }
          ]
        },
        { veces: 2, superior: [{ texto: 'Chivas Rayadas de Guadalajara', cols: 14, rows: 2 }] },
        { superior: [{ texto: 'Chivas Rayadas de Guadalajara', cols: 2, rows: 2 }] },
      ]
    },
    {
      className: 'fila1 top1',
      classNameInf: 'fila1',
      etapas: [
        {
          superior: [{ className: 'noLiga', texto: 'Nacional (Guadalajara)', cols: 38 }],
          inferior: [
            {
              className: 'noLiga noLiga_top',
              texto: '(Liga Occidental)',
              cols: 38
            }],
        },
        { superior: [{ className: 'fila1', cols: 26, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 10, rows: 2 }] },
        { superior: [{ className: 'lmx_nacgdl', texto: 'Nacional (Guadalajara)', cols: 8, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 9, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 8, rows: 2 }] },
        { superior: [{ cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 10, rows: 2 }] },
        {
          superior: [{ className: 'noLiga noLiga_chgname', texto: 'Satélites de Tulancingo', cols: 12 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 12 }],
        }
      ]
    },
    {
      className: 'lmx_oro top2',
      classNameInf: 'lmx_oro',
      etapas: [
        { superior: [{ className: 'fila2', cols: 4, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Oro', cols: 34 }],
          inferior: [
            {
              className: 'noLiga noLiga_top',
              texto: '(Liga Occidental)',
              cols: 34
            }],
        },
        { superior: [{ className: 'fila2', cols: 2, rows: 2 }] },
        { veces: 3, superior: [{ texto: 'Oro (Guadalajara)', cols: 10, rows: 2 }] },
        {
          superior: [
            { cols: 6 },
            { texto: '★', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{ texto: 'Oro (Guadalajara)', cols: 10 }]
        },
        { superior: [{ texto: 'Oro (Guadalajara)', cols: 13, rows: 2 }] },
        {
          superior: [{
            className: 'lmx_oro_chgname',
            texto: 'Gallos de Jalisco (Guadalajara)',
            cols: 10, rows: 2
          }]
        },
        { superior: [{ texto: 'Gallos de Jalisco (Guadalajara)', cols: 10, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 10, rows: 2 }] }
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 8 }] },
        {
          superior: [
            {
              className: 'noLiga',
              texto: 'Liga Veracruzana',
              cols: 16
            }],
        },
        { superior: [{ className: 'lmx_ado', texto: 'A.D.O. (Orizaba)', cols: 12 }] },
        { superior: [{ cols: 2 }] },
        { superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 6 }] },
      ]
    },
    {
      className: 'lmx_leon top2',
      classNameInf: 'lmx_leon',
      etapas: [
        {
          superior: [
            {
              className: 'noLiga',
              texto: 'Unión de Curtidores (León)',
              cols: 46
            }],
          inferior: [
            {
              className: 'noLiga noLiga_top',
              texto: '(Ligas regionales Guanajuato)',
              cols: 46
            }],
        },
        { superior: [{ texto: 'Unión-León', cols: 6, rows: 3 }] },
        {
          superior: [
            { className: 'lmx_leon_changename', texto: '★', cols: 2 },
            { texto: '★◆', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{
            className: 'lmx_leon_top lmx_leon_changename',
            texto: 'Esmeraldas de León',
            cols: 6, rows: 2
          }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{
            className: 'lmx_leon_top',
            texto: 'Esmeraldas de León',
            cols: 8, rows: 2
          }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{
            className: 'lmx_leon_top',
            texto: 'Esmeraldas de León',
            cols: 10, rows: 2
          }]
        },
        { superior: [{ texto: 'Esmeraldas de León', cols: 10, rows: 3 }] },
        {
          superior: [
            { cols: 4 },
            { texto: '◆', cols: 2 },
            { cols: 4 },
          ],
          inferior: [{
            className: 'lmx_leon_top',
            texto: 'Esmeraldas de León',
            cols: 10, rows: 2
          }]
        },
        {
          superior: [
            { cols: 3 },
            { texto: '◆', cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 4 },
          ],
          inferior: [{
            className: 'lmx_leon_top',
            texto: 'Esmeraldas de León',
            cols: 11, rows: 2
          }]
        },
        { superior: [{ texto: 'Esmeraldas de León', cols: 12, rows: 3 }] },
        { superior: [{ texto: 'Esmeraldas de León', cols: 10, rows: 3 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 16 }] },
        { superior: [{ className: 'noLiga', texto: 'Selección Guanajuato', cols: 10 }] }
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 4, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_puebla', texto: '◆', cols: 2 },
            { className: 'lmx_puebla', cols: 4 }
          ],
          inferior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 6 }]
        },
        { superior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 6, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_puebla', cols: 2 },
            { className: 'lmx_puebla', texto: '◆', cols: 2 },
            { className: 'lmx_puebla', cols: 2 },
          ],
          inferior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 6 }]
        },
        { superior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 4, rows: 2 }] },
        { superior: [{ cols: 16, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 13, rows: 2 }] },
        { veces: 2, superior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 10, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_puebla', cols: 4 },
            { className: 'lmx_puebla', texto: '★', cols: 2 },
            { className: 'lmx_puebla', cols: 4 },
          ],
          inferior: [{ className: 'lmx_puebla', texto: 'Puebla', cols: 10 }]
        },
      ]
    },
    {
      className: 'lmx_monterrey top1',
      classNameInf: 'lmx_monterrey',
      etapas: [
        { superior: [{ className: 'fila1 top1', cols: 20, rows: 2 }] },
        { superior: [{ className: 'fila1 top1 linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'fila1 top1 linea_div', cols: 4, rows: 2 }] },
        { superior: [{ texto: 'Monterrey', cols: 2, rows: 2 }] },
        { superior: [{ className: 'fila1 top1', cols: 8, rows: 2 }] },
        { superior: [{ className: 'linea_div fila1 top1', cols: 4, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Rayados de Monterrey', cols: 8 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }]
        },
        { superior: [{ texto: 'Rayados de Monterrey', cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6, rows: 2 }] },
        { veces: 2, superior: [{ texto: 'Pandilla de Monterrey', cols: 8, rows: 2 }] },
        { superior: [{ texto: 'Pandilla de Monterrey', cols: 9, rows: 2 }] },
        { veces: 2, superior: [{ texto: 'Pandilla de Monterrey', cols: 10, rows: 2 }] },
        { superior: [{ texto: 'Pandilla de Monterrey', cols: 6, rows: 2 }] },
      ]
    },
    {
      className: 'fila2 top2',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        {
          veces: 2, superior: [{
            className: 'lmx_sebas',
            texto: 'San Sebastián (León)',
            cols: 6
          }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 16 }] },
        { superior: [{ cols: 51 }] },
        { superior: [{ cols: 2 }] }
      ]
    },
    {
      className: 'fila1 top1',
      classNameInf: 'fila1',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 4, rows: 2 }] },
        {
          superior: [{
            className: 'lmx_tampico',
            texto: 'Jaibos de Tampico',
            cols: 10, rows: 2
          }]
        },
        {
          superior: [
            { className: 'lmx_tampico', cols: 4 },
            { className: 'lmx_tampico', texto: '★', cols: 2 },
            { className: 'lmx_tampico', cols: 4 },
          ],
          inferior: [{
            className: 'lmx_tampico',
            texto: 'Jaibos de Tampico', cols: 10
          }]
        },
        { superior: [{ className: 'lmx_tampico', texto: 'Jaibos de Tampico', cols: 6, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        {
          superior: [
            { className: 'lmx_tampico', cols: 2 },
            { className: 'lmx_tampico', texto: '◆', cols: 2 },
            { className: 'lmx_tampico', cols: 2 },
          ],
          inferior: [{
            className: 'lmx_tampico',
            texto: 'Jaibos de Tampico', cols: 6
          }]
        },
        { superior: [{ className: 'lmx_tampico', texto: 'Jaibos de Tampico', cols: 4, rows: 2 }] },
        { veces: 2, superior: [{ className: 'noLiga', texto: '2da. División', cols: 14, rows: 2 }] },
        {
          superior: [{ className: 'noLiga noLiga_chgname', texto: 'Bachilleres (Ocotlán)', cols: 3 },
          { className: 'noLiga noLiga_chgname', texto: 'Bachilleres (Guadalajara)', cols: 6 }
          ],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 9 }]
        },
        { superior: [{ cols: 6, rows: 2 }] }
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'lmx_zacatepec',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 4, rows: 2 }] },
        { superior: [{ cols: 10, rows: 2 }] },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: '2da. División',
            cols: 2, rows: 2
          }]
        },
        {
          superior: [
            { className: 'lmx_zacatepec', cols: 6 },
            { className: 'lmx_zacatepec', texto: '★', cols: 2 },
            { className: 'lmx_zacatepec', cols: 2 },
          ],
          inferior: [{
            className: 'lmx_zacatepec',
            texto: 'Cañeros de Zacatepec',
            cols: 10
          }]
        },
        {
          superior: [
            { className: 'lmx_zacatepec', texto: '◆', cols: 2 },
            { className: 'lmx_zacatepec', texto: '★', cols: 2 },
            { className: 'lmx_zacatepec', texto: '◆', cols: 2 },
            { className: 'lmx_zacatepec', cols: 2 }
          ],
          inferior: [{
            className: 'lmx_zacatepec',
            texto: 'Cañeros de Zacatepec',
            cols: 8
          }]
        },
        {
          superior: [
            {
              className: 'lmx_zacatepec',
              texto: 'Cañeros de Zacatepec',
              cols: 4, rows: 2
            }
          ]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        {
          superior: [
            {
              className: 'lmx_zacatepec',
              texto: 'Cañeros de Zacatepec',
              cols: 6, rows: 2
            }
          ]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 9, rows: 2 }] },
        {
          superior: [
            {
              className: 'lmx_zacatepec',
              texto: 'Cañeros de Zacatepec',
              cols: 12, rows: 2
            }
          ]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        {
          superior: [
            {
              className: 'lmx_zacatepec',
              texto: 'Cañeros de Zacatepec',
              cols: 12, rows: 2
            }
          ]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        {
          superior: [
            {
              className: 'lmx_zacatepec',
              texto: 'Cañeros de Zacatepec',
              cols: 2, rows: 2
            }
          ]
        },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ cols: 10 }] },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: '2da. División',
            cols: 4
          }]
        },
        {
          superior: [{
            className: 'lmx_piedad',
            texto: 'Reboceros de La Piedad',
            cols: 2
          }]
        },
        { veces: 3, superior: [{ className: 'noLiga', texto: '2da. División', cols: 10 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 11 }] },
        { superior: [{ cols: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 18 }] },
        { superior: [{ cols: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2 }] },
      ]
    },
    {
      className: 'lmx_toluca top2',
      classNameInf: 'lmx_toluca',
      etapas: [
        {
          superior: [{
            className: 'noLiga',
            texto: 'Ligas regionales (EdoMex)',
            cols: 20, rows: 2
          }]
        },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: 'Ligas regionales (EdoMex)',
            cols: 24, rows: 2
          }]
        },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: 'Ligas regionales (EdoMex)',
            cols: 14, rows: 2
          }]
        },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: '2da. División',
            cols: 6, rows: 2
          }]
        },
        {
          superior: [
            { cols: 4 },
            { texto: '◆', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{
            texto: 'Diablos Rojos de Toluca',
            cols: 10
          }]
        },
        { veces: 2, superior: [{ texto: 'Diablos Rojos de Toluca', cols: 8, rows: 2 }] },
        {
          superior: [
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{
            texto: 'Diablos Rojos de Toluca',
            cols: 6
          }]
        },
        { superior: [{ texto: 'Diablos Rojos de Toluca', cols: 7, rows: 2 }] },
        {
          superior: [
            { cols: 4 },
            { texto: '★', cols: 2 },
            { cols: 4 },
          ],
          inferior: [{
            texto: 'Diablos Rojos de Toluca',
            cols: 10
          }]
        },
        { superior: [{ texto: 'Diablos Rojos de Toluca', cols: 10, rows: 2 }] },
        { superior: [{ texto: 'Diablos Rojos de Toluca', cols: 6, rows: 2 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ cols: 10 }] },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: '2da. División',
            cols: 8
          }]
        },
        { veces: 3, superior: [{ className: 'lmx_irapuato', texto: 'Freseros de Irapuato', cols: 10 }] },
        { superior: [{ className: 'lmx_irapuato', texto: 'Freseros de Irapuato', cols: 7 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 14 }] },
        { superior: [{ cols: 6 }] }
      ]
    },
    {
      className: 'fila2 top2',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ cols: 10 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 1 }] },
        { superior: [{ cols: 1 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 4 }] },
        { superior: [{ className: 'lmx_cuautla', texto: 'Arroceros de Cuautla', cols: 8 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 4 }] },
        { superior: [{ cols: 19 }] },
        { veces: 2, superior: [{ className: 'noLiga', texto: '2da. División', cols: 10 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6 }] },
        { superior: [{ cols: 4 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ cols: 10 }] },
        {
          superior: [{
            className: 'noLiga linea_div',
            texto: '2da. División',
            cols: 10
          }]
        },
        { superior: [{ className: 'lmx_zamora', texto: 'Zamora', cols: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2 }] },
        { superior: [{ className: 'lmx_zamora', texto: 'Zamora', cols: 6 }] },
        { veces: 2, superior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 13 }] },
        { superior: [{ cols: 8 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 14 }] },
        // { superior: [{ cols: 2 }] },
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 4, rows: 2 }] },
        { superior: [{ cols: 10, rows: 2 }] },
        { superior: [{ className: 'noLiga linea_div', texto: '2da. División', cols: 14, rows: 2 }] },
        { superior: [{ className: 'lmx_morelia', texto: 'Morelia', cols: 12, rows: 2 }] },
        { superior: [{ className: 'lmx_morelia', texto: 'Morelia', cols: 10, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6, rows: 2 }] },
        { superior: [{ cols: 1, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Atlético Morelia', cols: 8 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }]
        },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 12, rows: 2 }] },
        { superior: [{ className: 'lmx_morelia', texto: 'Atĺetico Morelia', cols: 8, rows: 2 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 4 }] },
        { superior: [{ cols: 10 }] },
        { superior: [{ className: 'linea_div', cols: 8 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }] },
        { superior: [{ className: 'lmx_celaya', texto: 'Celaya', cols: 6 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 10 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }] },
        { superior: [{ cols: 9 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6 }] },
        { superior: [{ cols: 16 }] }
      ]
    },
    {
      className: 'lmx_unam top2',
      classNameInf: 'lmx_unam',
      etapas: [
        { superior: [{ className: 'fila2', cols: 20, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 8, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 6, rows: 2 }] },
        { superior: [{ className: 'fila2', cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 8, rows: 2 }] },
        { superior: [{ texto: 'Pumas U.N.A.M. (Cd. de México)', cols: 10, rows: 2 }] },
        { superior: [{ texto: 'Pumas U.N.A.M. (Cd. de México)', cols: 11, rows: 2 }] },
        {
          superior: [
            { cols: 4 },
            { texto: '◆', cols: 2 },
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Pumas U.N.A.M. (Cd. de México)', cols: 12 }]
        },
        {
          superior: [
            { cols: 4 },
            { texto: '★', cols: 2 },
            { cols: 6 },
          ],
          inferior: [{ texto: 'Pumas U.N.A.M. (Cd. de México)', cols: 12 }]
        },
        { superior: [{ texto: 'Pumas U.N.A.M. (Cd. de México)', cols: 2, rows: 2 }] },
      ]
    },
    {
      className: 'lmx_cruzazul top1',
      classNameInf: 'lmx_cruzazul',
      etapas: [
        { superior: [{ className: 'fila1', cols: 20, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 22, rows: 2 }] },
        {
          superior: [{
            className: 'noLiga',
            texto: 'Cruz Azul (Jasso)', cols: 6
          }],
          inferior: [{
            className: 'noLiga',
            texto: '2da. División', cols: 6
          }]
        },
        {
          superior: [
            { cols: 8 },
            { texto: '★◆', cols: 2 },
          ],
          inferior: [{ texto: 'Cruz Azul (Jasso)', cols: 10 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 1 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Cruz Azul (Jasso)', cols: 5 }]
        },
        {
          superior: [
            { className: 'lmx_cruzazul_changename', texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 },
          ],
          inferior: [{ texto: 'Cruz Azul (Cd. de México)', cols: 8 }]
        },
        {
          superior: [
            { cols: 6 },
            { texto: '★', cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 2 }
          ],
          inferior: [{ texto: 'Cruz Azul (Cd. de México)', cols: 12 }]
        },
        { superior: [{ texto: 'Cruz Azul (Cd. de México)', cols: 8, rows: 2 }] }
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 12, rows: 2 }] },
        {
          superior: [{
            className: 'noLiga',
            texto: 'Refinería Madero', cols: 12
          }],
          inferior: [{
            className: 'noLiga',
            texto: '2da. División', cols: 12
          }]
        },
        {
          superior: [{
            className: 'noLiga noLiga_chgname',
            texto: 'Petroleros de Cd. Madero', cols: 6
          }],
          inferior: [{
            className: 'noLiga',
            texto: '2da. División', cols: 6
          }]
        },
        { superior: [{ className: 'lmx_madero', texto: 'Petroleros de Cd. Madero', cols: 2, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 15, rows: 2 }] },
        { superior: [{ className: 'lmx_madero', texto: 'Petroleros de Cd. Madero', cols: 4, rows: 2 }] },
        { superior: [{ cols: 20, rows: 2 }] }
      ]
    },
    {
      className: 'fila1 top1',
      classNameInf: 'fila1',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 6, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Gavilanes de Anáhuac', cols: 4 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 4 }]
        },
        { superior: [{ cols: 6, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Jabatos de Nuevo León (Monterrey)', cols: 5 },
          { className: 'noLiga noLiga_chgname', texto: 'Tigres U.A.N.L. (Monterrey)', cols: 4 }
          ],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 9 }]
        },
        {
          superior: [{ className: 'noLiga noLiga_chgname', texto: 'Jabatos de Nuevo León (Monterrey)', cols: 7 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 7 }]
        },
        { superior: [{ className: 'lmx_jabatos', texto: 'Jabatos de Nuevo León (Monterrey)', cols: 6, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 5, rows: 2 }] },
        { superior: [{ cols: 28, rows: 2 }] }
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        {
          superior: [{ className: 'linea_div noLiga', texto: 'Pachuca A.C.', cols: 2 }],
          inferior: [{ className: 'linea_div noLiga', texto: '2da. División', cols: 2 }]
        },
        { superior: [{ cols: 18, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 14, rows: 2 }] },
        { superior: [{ className: 'lmx_pachuca', texto: 'Tuzos de Pachuca', cols: 13, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        { superior: [{ cols: 2, rows: 2 }] },
        { veces: 2, superior: [{ className: 'noLiga', texto: '2da. División', cols: 10, rows: 2 }] },
      ]
    },
    {
      className: 'fila1 top1',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ className: 'linea_div', cols: 8 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 12 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 16 }] },
        { superior: [{ className: 'lmx_laguna', texto: 'Algodoneros de Laguna (Torreón)', cols: 7 }] },
        { superior: [{ className: 'lmx_laguna', texto: 'Algodoneros de Laguna (Torreón)', cols: 8 }] },
        { superior: [{ className: 'lmx_laguna', texto: 'Algodoneros de Laguna (Torreón)', cols: 6 }] },
        { superior: [{ className: 'lmx_coyotes', texto: 'Coyotes Deportivo Neza', cols: 14 }] },
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 20, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Cataluña (Torreón)', cols: 6 },
          { className: 'noLiga noLiga_chgname', texto: 'Diablos Blancos de Torreón', cols: 12 }
          ],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 18 }],
        },
        { superior: [{ className: 'lmx_torreon', texto: 'Diablos Blancos de Torreón', cols: 11, rows: 2 }] },
        { superior: [{ className: 'lmx_udg', texto: 'Leones Negros de U. de G. (Guadalajara)', cols: 12, rows: 2 }] },
        { superior: [{ className: 'lmx_udg', texto: 'Leones Negros de U. de G. (Guadalajara)', cols: 10, rows: 2 }] },
      ]
    },
    {
      className: 'fila1 top1',
      className: 'fila1',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'San Luis (SLP)', cols: 8 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 8 }]
        },
        { superior: [{ cols: 19, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2, rows: 2 }] },
        { superior: [{ className: 'lmx_slp', texto: 'Santos de San Luis (SLP)', cols: 6, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 4, rows: 2 }] },
        { superior: [{ className: 'lmx_slp', texto: 'Santos de San Luis (SLP)', cols: 2, rows: 2 }] },
        { superior: [{ className: 'lmx_tampico', texto: 'Jaibos de Tampico', cols: 10, rows: 2 }] },
        {
          superior: [
            { className: 'noLiga', cols: 2 },
            { className: 'noLiga noLiga_chgname', texto: 'Freseros de Irapuato', cols: 4 }
          ],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 6 }]
        },
      ]
    },
    {
      className: 'lmx_tigres top2',
      classNameInf: 'lmx_tigres',
      etapas: [
        { superior: [{ className: 'fila2', cols: 20, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 24, rows: 2 }] },
        { veces: 2, superior: [{ className: 'fila2 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila2 linea_div', cols: 20, rows: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 15, rows: 2 }] },
        {
          superior: [
            { cols: 2 },
            { texto: '◆', cols: 2 },
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 4 }
          ],
          inferior: [{ texto: 'Tigres U.A.N.L. (San Nicolás de los Garza)', cols: 12 }]
        },
        {
          superior: [
            { cols: 2 },
            { texto: '★', cols: 2 },
            { cols: 6 }
          ],
          inferior: [{ texto: 'Tigres U.A.N.L. (San Nicolás de los Garza)', cols: 10 }]
        },
      ]
    },
    {
      className: 'fila1 top1',
      // classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20 }] },
        { superior: [{ className: 'linea_div', cols: 24 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14 }] },
        { superior: [{ className: 'linea_div', cols: 20 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 15 }] },
        { superior: [{ className: 'lmx_udec', texto: 'Unión de Curtidores (León)', cols: 14 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 4 }] },
        { superior: [{ className: 'lmx_udec', texto: 'Unión de Curtidores (León)', cols: 2 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 2 }] },
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 33, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Pumas U.A.S.L.P. (SLP)', cols: 2 }],
          inferior: [{ className: 'noLiga', texto: '2da. División', cols: 2 }]
        },
        {
          superior: [{
            className: 'lmx_potosino',
            texto: 'Cachorros de Atlético Potosino (SLP)',
            cols: 12, rows: 2
          }]
        },
        {
          superior: [{
            className: 'lmx_potosino',
            texto: 'Cachorros de Atlético Potosino (SLP)',
            cols: 10, rows: 2
          }]
        },
      ]
    },
    {
      className: 'lmx_tecos top1',
      // classNameInf: 'fila2',
      etapas: [
        { superior: [{ className: 'fila1', cols: 20, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 24, rows: 2 }] },
        { veces: 2, superior: [{ className: 'fila1 linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 35, rows: 2 }] },
        {
          superior: [{ className: 'noLiga', texto: 'Tecolotes U.A.G. (Zapopan)', cols: 2 }],
          inferior: [{ className: 'noLiga noLiga_top', texto: '2da. División', cols: 2 }]
        },
        {
          veces: 2, superior: [{
            texto: 'Tecolotes U.A.G. (Zapopan)',
            cols: 10, rows: 2
          }]
        },
      ]
    },
    {
      className: 'fila2 top2',
      classNameInf: 'fila2',
      etapas: [
        { superior: [{ cols: 20, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 24, rows: 2 }] },
        { veces: 2, superior: [{ className: 'linea_div', cols: 14, rows: 2 }] },
        { superior: [{ className: 'linea_div', cols: 37, rows: 2 }] },
        {
          superior: [
            { className: 'noLiga', texto: 'Estudiantes de Querétaro', cols: 6 },
            { className: 'noLiga noLiga_chgname', texto: 'Atletas Campesinos (Querétaro)', cols: 4 }
          ],
          inferior: [{ className: 'noLiga noLiga_top', texto: '2da. División', cols: 10 }]
        },
        {
          superior: [{
            className: 'lmx_queretaro',
            texto: 'Atletas Campesinos',
            cols: 4, rows: 2
          }]
        },
        {
          superior: [{
            className: 'lmx_tammad',
            texto: 'Petroleros de Tampico-Madero',
            cols: 6, rows: 2
          }]
        },
      ]
    },
    {
      className: 'lmx_santos top1',
      // classNameInf: 'fila2',
      etapas: [
        { superior: [{ className: 'fila1', cols: 20 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 24 }] },
        { veces: 2, superior: [{ className: 'fila1 linea_div', cols: 14 }] },
        { superior: [{ className: 'fila1 linea_div', cols: 47 }] },
        { superior: [{ className: 'noLiga', texto: '2da. División', cols: 4 }] },
        { superior: [{ className: 'lmx_oaxtepec', texto: 'Halcones de Oaxtepec', cols: 4 }] },
        { superior: [{ className: 'lmx_angeles', texto: 'Ángeles de Puebla', cols: 2 }] },
      ]
    },
  ])
}

export default initLigaMXTableYears;


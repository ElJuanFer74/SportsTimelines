import { createYearHeaderRow, createStageRows } from '../sports_tl.js';

/**
 * Genera la fila de años de la NFL en el <thead> y <tfoot> de
 * la tabla con id "table_timeline".
 *
 * @returns {HTMLTableRowElement} La fila creada.
 */
export function initNflTableYears() {
    console.log('Por aqui');
    return createYearHeaderRow([
        { startYear: "Prev", endYear: "Prev" },
        { startYear: 1933, endYear: 1933 },
        { startYear: 1934, endYear: 1934, columns: 2 },
        { startYear: 1935, endYear: 2025 },
    ]);
}

export function initNflTableData() {
    return createStageRows([
        {
            className: 'nfl_redskins top1',
            classNameInf: 'nfl_redskins',
            etapas: [
                { superior: [{ texto: 'Boston Redskins', cols: 6, rows: 2 }] },
                {
                    superior: [
                        {
                            className: 'nfl_redskins_chgname',
                            texto: '★'
                        },
                        { cols: 5 },
                        { texto: '★' },
                    ],
                    inferior: [{
                        className: 'nfl_redskins_chgname',
                        texto: 'Washinton Redskins',
                        cols: 7
                    }]
                },
                { veces: 2, superior: [{ texto: 'Washington Redskins', cols: 8, rows: 2 }] },
                { veces: 3, superior: [{ texto: 'Washington Redskins', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 4 },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'Washington Redskins', cols: 7 }]
                },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 3 },
                    ],
                    inferior: [{ texto: 'Washington Redskins', cols: 7 }]
                },
                { veces: 2, superior: [{ texto: 'Washington Redskins', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Washington Redskins', cols: 9, rows: 2 }] },
                {
                    superior: [{
                        className: 'nfl_redskins_chgname ',
                        texto: 'Washington Football Team',
                        cols: 2, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'nfl_redskins_chgname ',
                        texto: 'Washington Commanders',
                        cols: 4, rows: 2
                    }]
                },
            ]
        },
        {
            className: 'nfl_colts top2',
            classNameInf: 'nfl_colts',
            etapas: [
                { superior: [{ className: 'fila1 top2', cols: 13, rows: 2 }] },
                {
                    superior: [
                        {
                            className: 'nfl_yanks top2',
                            texto: 'Boston Yanks',
                            cols: 1, rows: 2
                        }
                    ]
                },
                {
                    superior: [{
                        className: 'nfl_yanks nfl_yanks_chgname center-vert',
                        texto: 'The Yanks',
                        cols: 1, rows: 3
                    }]
                },
                {
                    superior: [{
                        className: 'nfl_yanks nfl_yanks_chgname',
                        texto: 'Boston Yanks',
                        cols: 3, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'nfl_bulldogs',
                        texto: 'New York Bulldogs',
                        cols: 1, rows: 2
                    }]
                },
                {
                    superior: [
                        {
                            className: 'nfl_bulldogs nfl_bulldogs_chgname',
                            texto: 'New York Yanks',
                            cols: 2, rows: 2
                        },
                    ]
                },
                {
                    superior: [{
                        className: 'nfl_texans',
                        texto: 'Dallas Texans',
                        cols: 1, rows: 2
                    }]
                },
                {
                    superior: [
                        { cols: 5 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 5 }
                    ],
                    inferior: [{ texto: 'Baltimore Colts', cols: 12 }]
                },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '◆' },
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{ texto: 'Baltimore Colts', cols: 7 }]
                },
                { veces: 2, superior: [{ texto: 'Baltimore Colts', cols: 6, rows: 2 }] },
                {
                    superior: [{
                        className: 'nfl_colts_chgname',
                        texto: 'Indianapolis Colts',
                        cols: 8, rows: 2
                    }]
                },
                { superior: [{ texto: 'Indianapolis Colts', cols: 9, rows: 2 }] },
                {
                    superior: [
                        { cols: 5 },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Indianapolis Colts', cols: 10 }]
                },
                { superior: [{ texto: 'Indianapolis Colts', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'Indianapolis Colts', cols: 6, rows: 2 }] },
            ]
        },
        {
            className: 'fila1 top1',
            // classNameInf: 'nfl_colts',
            etapas: [
                {
                    superior: [{ className: 'nfl_brooklyn', texto: 'Brooklyn Dodgers', cols: 13 }],
                },
                {
                    superior: [
                        // { className: 'nfl_brooklyn', cols: 1 },
                        {
                            className: 'nfl_brooklyn nfl_brooklyn_chgname',
                            texto: 'Brooklyn Tigers', cols: 1
                        }
                    ],
                },
                {
                    superior: [{
                        className: 'noLiga',
                        texto: 'New York Yankees (AAFC)',
                        cols: 3
                    }]
                },
                {
                    superior: [{
                        className: 'noLiga noLiga_chgname',
                        texto: 'Brooklyn-NY Yankees (AAFC)',
                        cols: 1
                    }]
                },
                { veces: 3, superior: [{ cols: 24 }] },
                { superior: [{ cols: 4 }] }
            ]
        },
        {
            className: 'nfl_colts top2',
            //     classNameInf: 'nfl_colts',
            etapas: [
                //         {
                //             superior: [{ className: 'nfl_brooklyn', texto: 'Brooklyn Dodgers', cols: 12 }],
                //             inferior: [{ className: 'fila1 top1', cols: 12 }]
                //         },
                //         {
                //             superior: [
                //                 { className: 'nfl_brooklyn', cols: 1 },
                //                 {
                //                     className: 'nfl_brooklyn nfl_brooklyn_chgname',
                //                     texto: 'Brooklyn Tigers', cols: 1
                //                 }
                //             ],
                //             inferior: [
                //                 { className: 'fila1 top1' },
                //                 { className: 'nfl_yanks top1', texto: 'Boston Yanks', cols: 1 }
                //             ]
                //         },
                //         {
                //             superior: [{
                //                 className: 'nfl_yanks nfl_yanks_chgname center-vert',
                //                 texto: 'The Yanks',
                //                 rows: 2
                //             }]
                //         },
                //         {
                //             superior: [{
                //                 className: 'noLiga',
                //                 texto: 'New York Yankees (AAFC)',
                //                 cols: 3
                //             }],
                //             inferior: [{
                //                 className: 'nfl_yanks nfl_yanks_chgname',
                //                 texto: 'Boston Yanks',
                //                 cols: 3
                //             }]
                //         },
                //         {
                //             superior: [{
                //                 className: 'noLiga noLiga_chgname',
                //                 texto: 'Brooklyn-NY Yankees (AAFC)',
                //                 cols: 1
                //             }],
                //             inferior: [{
                //                 className: 'nfl_bulldogs',
                //                 texto: 'New York Bulldogs',
                //                 cols: 1
                //             }]
                //         },
                //         {
                //             superior: [
                //                 {
                //                     className: 'nfl_bulldogs nfl_bulldogs_chgname',
                //                     texto: 'New York Yanks',
                //                     cols: 2, rows: 2
                //                 },
                //             ]
                //         },
                //         {
                //             superior: [{
                //                 className: 'nfl_texans',
                //                 texto: 'Dallas Texans',
                //                 cols: 1, rows: 2
                //             }]
                //         },
                /* {
                    superior: [
                        { cols: 5 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 5 }
                    ],
                    inferior: [{ texto: 'Baltimore Colts', cols: 12 }]
                },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '◆' },
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{ texto: 'Baltimore Colts', cols: 7 }]
                },
                { veces: 2, superior: [{ texto: 'Baltimore Colts', cols: 6, rows: 2 }] },
                {
                    superior: [{
                        className: 'nfl_colts_chgname',
                        texto: 'Indianapolis Colts',
                        cols: 8, rows: 2
                    }]
                },
                { superior: [{ texto: 'Indianapolis Colts', cols: 9, rows: 2 }] },
                {
                    superior: [
                        { cols: 5 },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Indianapolis Colts', cols: 10 }]
                },
                { superior: [{ texto: 'Indianapolis Colts', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'Indianapolis Colts', cols: 6, rows: 2 }] }, */
            ]
        },
        {
            className: 'nfl_bears top2',
            classNameInf: 'nfl_bears',
            etapas: [
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 1 },
                    ],
                    inferior: [{ texto: 'Chicago Bears', cols: 3 }]
                },
                { superior: [{ texto: 'Chicago Bears', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{ texto: 'Chicago Bears', cols: 5 }]
                },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [{ texto: 'Chicago Bears', cols: 5 }]
                },
                { superior: [{ texto: 'Chicago Bears', cols: 9, rows: 2 }] },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { cols: 5 }
                    ],
                    inferior: [{ texto: 'Chicago Bears', cols: 10 }]
                },
                { veces: 2, superior: [{ texto: 'Chicago Bears', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 5 },
                    ],
                    inferior: [{ texto: 'Chicago Bears', cols: 8 }]
                },
                { veces: 4, superior: [{ texto: 'Chicago Bears', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Chicago Bears', cols: 3, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_packers top2',
            classNameInf: 'nfl_packers',
            etapas: [
                { superior: [{ texto: 'Green Bay Packers', cols: 5, rows: 2 }] },
                {
                    superior: [
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'Green Bay Packers', cols: 4, }]
                },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{ texto: 'Green Bay Packers', cols: 6, }]
                },
                { veces: 2, superior: [{ texto: 'Green Bay Packers', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 },
                    ],
                    inferior: [{ texto: 'Green Bay Packers', cols: 10, }]
                },
                { superior: [{ texto: 'Green Bay Packers', cols: 9, rows: 2 }] },
                { veces: 2, superior: [{ texto: 'Green Bay Packers', cols: 8, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Green Bay Packers', cols: 6, }]
                },
                { superior: [{ texto: 'Green Bay Packers', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 5 }
                    ],
                    inferior: [{ texto: 'Green Bay Packers', cols: 8, }]
                },
                { superior: [{ texto: 'Green Bay Packers', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'Green Bay Packers', cols: 3, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_giants top1',
            classNameInf: 'nfl_giants',
            etapas: [
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'New York Giants', cols: 5 }]
                },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 1 },
                    ],
                    inferior: [{ texto: 'New York Giants', cols: 4 }]
                },
                { veces: 2, superior: [{ texto: 'New York Giants', cols: 5, rows: 2 }] },
                {
                    superior: [
                        { cols: 6 },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [{ texto: 'New York Giants', cols: 10 }]
                },
                { veces: 2, superior: [{ texto: 'New York Giants', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'New York Giants', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'New York Giants', cols: 9 }]
                },
                { superior: [{ texto: 'New York Giants', cols: 11, rows: 2 }] },
                // { superior: [{ texto: 'New York Giants', cols: 4, rows: 2 }] },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'New York Giants', cols: 10 }]
                },
                { superior: [{ texto: 'New York Giants', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'New York Giants', cols: 4, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_detroit top2',
            classNameInf: 'nfl_detroit',
            etapas: [
                {
                    superior: [{
                        className: 'nfl_spartans',
                        texto: 'Portsmoth Spartans',
                        cols: 2, rows: 2
                    }]
                },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 2 },
                    ],
                    inferior: [{ texto: 'Detroit Lions', cols: 5 }]
                },
                { veces: 2, superior: [{ texto: 'Detroit Lions', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'Detroit Lions', cols: 6 }]
                },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [{
                        texto: 'Detroit Lions', cols: 5
                    }]
                },
                { veces: 7, superior: [{ texto: 'Detroit Lions', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Detroit Lions', cols: 9, rows: 2 }] },
            ]
        },

        {
            className: 'nfl_cards top2',
            classNameInf: 'nfl_cards',
            etapas: [
                { superior: [{ texto: 'Chicago Cardinals', cols: 13, rows: 2 }] },
                { superior: [{ className: 'center-vert', texto: 'Chi-Pitt', rows: 4 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 2 },
                    ],
                    inferior: [{ texto: 'Chicago Cardinals', cols: 5 }]
                },
                { superior: [{ texto: 'Chicago Cardinals', cols: 10, rows: 2 }] },
                {
                    superior: [{
                        className: 'nfl_cards_chgname',
                        texto: 'St. Louis Cardinals',
                        cols: 10, rows: 2
                    }]
                },
                { veces: 2, superior: [{ texto: 'St. Louis Cardinals', cols: 9, rows: 2 }] },
                {
                    superior: [{
                        className: 'nfl_cards_chgname',
                        texto: 'Phoenix Cardinals',
                        cols: 6, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'nfl_cards_chgname',
                        texto: 'Arizona Cardinals (Phoenix)',
                        cols: 9, rows: 2
                    }]
                },
                { veces: 2, superior: [{ texto: 'Arizona Cardinals (Phoenix)', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Arizona Cardinals (Phoenix)', cols: 7, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_pitt top1',
            classNameInf: 'nfl_pitt',
            etapas: [
                { superior: [{ className: 'fila1', rows: 2 }] },
                { superior: [{ texto: 'Pittsburgh Pirates', cols: 8, rows: 2 }] },
                { superior: [{ className: 'nfl_pitt_chgname', texto: 'Pittsburgh Steelers', cols: 3, rows: 2 }] },
                { superior: [{ className: 'center-vert', texto: 'Phil-Pitt Steagles', rows: 4 }] },
                { veces: 3, superior: [{ texto: 'Pittsburgh Steelers', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Pittsburgh Steelers', cols: 5, rows: 2 }] },
                {
                    superior: [
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'Pittsburgh Steelers', cols: 6 }]
                },
                { veces: 2, superior: [{ texto: 'Pittsburgh Steelers', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Pittsburgh Steelers', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [{ texto: 'Pittsburgh Steelers', cols: 10 }]
                },
                { superior: [{ texto: 'Pittsburgh Steelers', cols: 10, rows: 2 }] },
                { superior: [{ texto: 'Pittsburgh Steelers', cols: 4, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_eagles top2',
            classNameInf: 'nfl_eagles',
            etapas: [
                { superior: [{ className: 'fila2', rows: 2 }] },
                { superior: [{ texto: 'Philadelphia Eagles', cols: 11, rows: 2 }] },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'Philadelphia Eagles', cols: 6 }]
                },
                { superior: [{ texto: 'Philadelphia Eagles', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '★' },
                        { cols: 3 },
                    ],
                    inferior: [{ texto: 'Philadelphia Eagles', cols: 7 }]
                },
                { veces: 5, superior: [{ texto: 'Philadelphia Eagles', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'Philadelphia Eagles', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 6 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{ texto: 'Philadelphia Eagles', cols: 11 }]
                },
            ]
        },
        {
            className: 'fila1 top1',
            etapas: [
                { superior: [{ className: 'fila1' }] },
                { superior: [{ className: 'nfl_reds', texto: 'Cincinnati Reds', cols: 2 }] },
                { superior: [{ className: 'nfl_gunners', texto: 'St. Louis Gunners', cols: 1 }] },
                { superior: [{ cols: 15 }] },
                { superior: [{ className: 'linea_div', cols: 20 }] },
                { superior: [{ className: 'linea_div', cols: 25 }] },
                { superior: [{ cols: 25 }] },
                { superior: [{ cols: 6 }] },
            ]
        },
        {
            className: 'nfl_rams top2',
            classNameInf: 'nfl_rams',
            etapas: [
                { superior: [{ className: 'fila2', cols: 5, rows: 2 }] },
                { superior: [{ className: 'noLiga', texto: 'AFL-2', rows: 2 }] },
                { superior: [{ texto: 'Cleveland Rams', cols: 6, rows: 2 }] },
                { superior: [{ className: 'fila2', cols: 1, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'Cleveland Rams', cols: 2 }]
                },
                {
                    superior: [{
                        className: 'nfl_rams_chgname',
                        texto: 'Los Angeles Rams',
                        cols: 4, rows: 2
                    }]
                },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [{
                        texto: 'Los Angeles Rams',
                        cols: 5
                    }]
                },
                { veces: 5, superior: [{ texto: 'Los Angeles Rams', cols: 8, rows: 2 }] },
                {
                    superior: [
                        { className: 'nfl_rams_chgname', cols: 4 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{
                        className: 'nfl_rams_chgname',
                        texto: 'St. Louis Rams',
                        cols: 7
                    }]
                },
                { veces: 2, superior: [{ texto: 'St. Louis Rams', cols: 7, rows: 2 }] },
                // { superior: [{ texto: 'St. Louis Rams', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { className: 'nfl_rams_chgname', cols: 5 },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [{
                        className: 'nfl_rams_chgname',
                        texto: 'Los Angeles Rams',
                        cols: 10
                    }]
                },
            ]
        },
        {
            className: 'fila1',
            etapas: [
                { superior: [{ className: 'prev_liga text-right', texto: 'AAFC', cols: 15 }] },
                { superior: [{ className: 'aafc_miami', texto: 'Miami Seahawks', cols: 1 }] },
                { superior: [{ className: 'nfl_colts', texto: 'Baltimore Colts', cols: 3 }] },
                { superior: [{ className: 'nfl_colts linea_div', texto: 'Baltimore Colts', cols: 1 }] },
                { superior: [{ cols: 19 }] },
                { superior: [{ className: 'linea_div', cols: 25 }] },
                { superior: [{ cols: 25 }] },
                { superior: [{ cols: 6 }] },
            ]
        },
        {
            className: 'nfl_cleveland top2',
            classNameInf: 'nfl_cleveland',
            etapas: [
                { superior: [{ className: 'fila2', cols: 15, rows: 2 }] },
                {
                    superior: [
                        { texto: '★' },
                        { texto: '★' },
                        { texto: '★' },
                        { texto: '★' },
                    ],
                    inferior: [
                        { texto: 'Cleveland Browns', cols: 4 }
                    ]
                },
                {
                    superior: [
                        { className: 'linea_div', texto: '★' },
                        { cols: 3 },
                        { texto: '★' },
                        { texto: '★' },
                    ],
                    inferior: [{ className: 'linea_div', texto: 'Cleveland Browns', cols: 6 }]
                },
                { veces: 4, superior: [{ texto: 'Cleveland Browns', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'Cleveland Browns', cols: 4, rows: 2 }] },
                {
                    superior: [
                        { className: 'nfl_ravens', cols: 4 },
                        { className: 'nfl_ravens', texto: '★' },
                        { className: 'nfl_ravens', cols: 4 }
                    ],
                    inferior: [{
                        className: 'nfl_ravens',
                        texto: 'Baltimore Ravens',
                        cols: 9
                    }]
                },
                {
                    superior: [{
                        className: 'nfl_ravens',
                        texto: 'Baltimore Ravens',
                        cols: 6, rows: 2
                    }]
                },
                {
                    superior: [
                        { className: 'nfl_ravens', cols: 2 },
                        { className: 'nfl_ravens', texto: '★' },
                        { className: 'nfl_ravens', cols: 4 },
                    ],
                    inferior: [{
                        className: 'nfl_ravens',
                        texto: 'Baltimore Ravens',
                        cols: 7
                    }]
                },
                { superior: [{ className: 'nfl_ravens', texto: 'Baltimore Ravens', cols: 8, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_49ers top1',
            classNameInf: 'nfl_49ers',
            etapas: [
                { superior: [{ className: 'fila1', cols: 15, rows: 2 }] },
                { superior: [{ texto: 'San Francisco 49ers', cols: 4, rows: 2 }] },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'San Francisco 49ers',
                        cols: 7, rows: 2
                    }]
                },
                { veces: 2, superior: [{ texto: 'San Francisco 49ers', cols: 9, rows: 2 }] },
                { superior: [{ texto: 'San Francisco 49ers', cols: 5, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'San Francisco 49ers', cols: 7 }]
                },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 4 },
                        { texto: '★' },
                    ],
                    inferior: [{ texto: 'San Francisco 49ers', cols: 8 }]
                },
                { veces: 3, superior: [{ texto: 'San Francisco 49ers', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'San Francisco 49ers', cols: 7, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_dallas',
            classNameInf: 'nfl_dallas',
            etapas: [
                { superior: [{ className: 'fila2 prev_liga', cols: 15, rows: 2 }] },
                { superior: [{ className: 'fila2', cols: 4, rows: 2 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 10, rows: 2 }] },
                { superior: [{ className: 'top2', texto: 'Dallas Cowboys', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { className: 'top2', cols: 4 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 3 },
                    ],
                    inferior: [{ texto: 'Dallas Cowboys', cols: 8 }]
                },
                {
                    superior: [
                        { className: 'top2', cols: 3 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 3 },
                    ],
                    inferior: [{ texto: 'Dallas Cowboys', cols: 7 }]
                },
                { superior: [{ className: 'top2', texto: 'Dallas Cowboys', cols: 8, rows: 2 }] },
                {
                    superior: [
                        { className: 'top2', cols: 2 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 1 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 1 },
                    ],
                    inferior: [{ texto: 'Dallas Cowboys', cols: 7 }]
                },
                { veces: 3, superior: [{ className: 'top2', texto: 'Dallas Cowboys', cols: 7, rows: 2 }] },
                { superior: [{ className: 'top2', texto: 'Dallas Cowboys', cols: 8, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_minnesota top1',
            classNameInf: 'nfl_minnesota',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 11, rows: 2 }] },
                { superior: [{ texto: 'Minnesota Vikings', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '◆' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Minnesota Vikings', cols: 6 }]
                },
                { veces: 6, superior: [{ texto: 'Minnesota Vikings', cols: 8, rows: 2 }] },
                { superior: [{ texto: 'Minnesota Vikings', cols: 4, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_atlanta top2',
            etapas: [
                { superior: [{ className: 'fila2 prev_liga', cols: 19 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 16 }] },
                { veces: 8, superior: [{ texto: 'Atlanta Falcons', cols: 7 }] },
                { superior: [{ texto: 'Atlanta Falcons', cols: 4 }] },
            ]
        },
        {
            className: 'nfl_saints top1',
            classNameInf: 'nfl_saints',
            etapas: [
                { superior: [{ className: 'fila1 prev_liga', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 17, rows: 2 }] },
                { veces: 5, superior: [{ texto: 'New Orleans Saints', cols: 8, rows: 2 }] },
                // { superior: [{ texto: 'New Orleans Saints', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 5 }
                    ],
                    inferior: [{ texto: 'New Orleans Saints', cols: 8 }]
                },
                { superior: [{ texto: 'New Orleans Saints', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'New Orleans Saints', cols: 4, rows: 2 }] },
            ]
        },
        {
            className: 'afl_patriots',
            classNameInf: 'afl_patriots',
            etapas: [
                { superior: [{ className: 'fila2 prev_liga', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 prev_liga linea_div', cols: 1, rows: 2 }] },
                { superior: [{ className: 'fila2 prev_liga text-right', texto: 'AFL-3', cols: 9, rows: 2 }] },
                { superior: [{ className: 'top2', texto: 'Boston Patriots', cols: 10, rows: 2 }] },
                {
                    superior: [{
                        className: 'top2 afl_patriots_chgname linea_div',
                        texto: 'New England Patriots (Foxboro)',
                        cols: 10, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'top2',
                        texto: 'New England Patriots (Foxboro)',
                        cols: 10, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'top2',
                        texto: 'New England Patriots (Foxboro)',
                        cols: 9, rows: 2
                    }]
                },
                {
                    superior: [
                        { className: 'top2', cols: 2 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 1 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 2 },

                    ],
                    inferior: [{
                        texto: 'New England Patriots (Foxboro)',
                        cols: 8
                    }]
                },
                {
                    superior: [{
                        className: 'top2',
                        texto: 'New England Patriots (Foxboro)',
                        cols: 7, rows: 2
                    }]
                },
                {
                    superior: [
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 1 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 1 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 3 },
                    ],
                    inferior: [{
                        texto: 'New England Patriots (Foxboro)',
                        cols: 8
                    }]
                },
                {
                    superior: [{
                        className: 'top2',
                        texto: 'New England Patriots (Foxboro)',
                        cols: 4, rows: 2
                    }]
                },
            ]
        },
        {
            className: 'afl_buffalo top1',
            classNameInf: 'afl_buffalo',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 10, rows: 2 }] },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Buffalo Bills', cols: 10 }]
                },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'Buffalo Bills',
                        cols: 7, rows: 2
                    }]
                },
                { veces: 7, superior: [{ texto: 'Buffalo Bills', cols: 7, rows: 2 }] },
                // { superior: [{ texto: 'Buffalo Bills', cols: 3, rows: 2 }] },
            ]
        },
        {
            className: 'afl_chiefs top2',
            className: 'afl_chiefs',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 10, rows: 2 }] },
                {
                    superior: [
                        { className: 'nfl_texans', cols: 2 },
                        { className: 'nfl_texans', texto: '★' },
                        { cols: 3 },
                        { texto: '◆' },
                        { cols: 2 },
                        { texto: '★' },
                    ],
                    inferior: [
                        { className: 'nfl_texans', texto: 'Dallas Texans', cols: 3 },
                        { texto: 'Kansas City Chiefs', cols: 7 },
                    ]
                },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'Kansas City Chiefs',
                        cols: 8, rows: 2
                    }]
                },
                { veces: 5, superior: [{ texto: 'Kansas City Chiefs', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'Kansas City Chiefs', cols: 4, rows: 2 }] },
                {
                    superior: [
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 },
                    ],
                    inferior: [
                        { texto: 'Kansas City Chiefs', cols: 9 },
                    ]
                },
            ]
        },
        {
            className: 'afl_denver top1',
            classNameInf: 'afl_denver',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 10, rows: 2 }] },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'Denver Broncos',
                        cols: 6, rows: 2
                    }]
                },
                { veces: 4, superior: [{ texto: 'Denver Broncos', cols: 7, rows: 2 }] },
                {
                    superior: [
                        { cols: 3 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 3 }
                    ],
                    inferior: [
                        { texto: 'Denver Broncos', cols: 8 },
                    ]
                },
                { veces: 2, superior: [{ texto: 'Denver Broncos', cols: 6, rows: 2 }] },
                // { superior: [{ texto: 'Denver Broncos', cols: 5, rows: 2 }] },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 5 },
                    ],
                    inferior: [
                        { texto: 'Denver Broncos', cols: 7 },
                    ]
                },
                { superior: [{ texto: 'Denver Broncos', cols: 5, rows: 2 }] },
            ]
        },
        {
            className: 'afl_oilers top2',
            classNameInf: 'afl_oilers',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 10, rows: 2 }] },
                {
                    superior: [
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [
                        { texto: 'Houston Oilers', cols: 6 }
                    ]
                },
                { superior: [{ texto: 'Houston Oilers', cols: 4, rows: 2 }] },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'Houston Oilers',
                        cols: 6, rows: 2
                    }]
                },
                { veces: 3, superior: [{ texto: 'Houston Oilers', cols: 7, rows: 2 }] },
                {
                    superior: [{
                        className: 'afl_oilers_chgname',
                        texto: 'Tennessee Oilers (Memphis)',
                        cols: 1, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'afl_oilers_chgname',
                        texto: 'Tennessee Oilers (Nashville)',
                        cols: 1, rows: 2
                    }]
                },
                {
                    superior: [{
                        className: 'afl_oilers_chgname',
                        texto: 'Tennessee Titans (Nashville)',
                        cols: 9, rows: 2
                    }]
                },
                { veces: 2, superior: [{ texto: 'Tennessee Titans (Nashville)', cols: 9, rows: 2 }] },
                // { superior: [{ texto: 'Tennessee Titans (Nashville)', cols: 4, rows: 2 }] },
            ]
        },
        {
            className: 'afl_chargers top1',
            classNameInf: 'afl_chargers',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 10, rows: 2 }] },
                { superior: [{ texto: 'Los Angeles Chargers', cols: 1, rows: 2 }] },
                {
                    superior: [
                        { className: 'afl_chargers_chgname', cols: 2 },
                        { texto: '★' },
                        { cols: 6 }
                    ],
                    inferior: [{
                        className: 'afl_chargers_chgname',
                        texto: 'San Diego Chargers',
                        cols: 9
                    }]
                },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'San Diego Chargers',
                        cols: 8, rows: 2
                    }]
                },
                { veces: 5, superior: [{ texto: 'San Diego Chargers', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'San Diego Chargers', cols: 4, rows: 2 }] },
                {
                    superior: [{
                        className: 'afl_chargers_chgname',
                        texto: 'Los Angeles Chargers',
                        cols: 9, rows: 2
                    }]
                },
            ]
        },
        {
            className: 'afl_raiders top2',
            classNameInf: 'afl_raiders',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 10, rows: 2 }] },
                {
                    superior: [
                        { cols: 7 },
                        { texto: '◆' },
                        { cols: 4 }
                    ],
                    inferior: [{ texto: 'Oakland Raiders', cols: 12 }]
                },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{ texto: 'Oakland Raiders', cols: 7 }]
                },
                {
                    superior: [
                        { cols: 1 },
                        { texto: '★' },
                        { cols: 2 },
                        { texto: '★' },
                        { cols: 4 }
                    ],
                    inferior: [
                        { texto: 'Oakland Raiders', cols: 3 },
                        {
                            className: 'afl_raiders_chgname',
                            texto: 'Los Angeles Raiders',
                            cols: 6
                        }
                    ]
                },
                { superior: [{ texto: 'Los Angeles Raiders', cols: 7, rows: 2 }] },
                {
                    superior: [{
                        className: 'afl_raiders_chgname',
                        texto: 'Oakland Raiders',
                        cols: 7, rows: 2
                    }]
                },
                { veces: 2, superior: [{ texto: 'Oakland Raiders', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'Oakland Raiders', cols: 4, rows: 2 }] },
                {
                    superior: [{
                        className: 'afl_raiders_chgname',
                        texto: 'Las Vegas Raiders',
                        cols: 6, rows: 2
                    }]
                },
            ]
        },
        {
            className: 'afl_jets top1',
            className: 'afl_jets',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 10, rows: 2 }] },
                { superior: [{ texto: 'Titans of New York', cols: 3, rows: 2 }] },
                {
                    superior: [
                        { className: 'afl_jets_chgname', cols: 5 },
                        { texto: '★' },
                        { cols: 1 }
                    ],
                    inferior: [{
                        className: 'afl_jets_chgname',
                        texto: 'New York Jets',
                        cols: 7
                    }]
                },
                {
                    superior: [{
                        className: 'linea_div',
                        texto: 'New York Jets',
                        cols: 6, rows: 2
                    }]
                },
                { veces: 6, superior: [{ texto: 'New York Jets', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'New York Jets', cols: 8, rows: 2 }] },
            ]
        },
        {
            className: 'afl_miami top2',
            classNameInf: 'afl_miami',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 16, rows: 2 }] },
                { superior: [{ texto: 'Miami Dolphins', cols: 4, rows: 2 }] },
                {
                    superior: [
                        { className: 'linea_div', cols: 2 },
                        { texto: '★' },
                        { texto: '★' },
                        { cols: 2 }
                    ],
                    inferior: [{
                        className: 'linea_div',
                        texto: 'Miami Dolphins',
                        cols: 6
                    }]
                },
                { veces: 6, superior: [{ texto: 'Miami Dolphins', cols: 7, rows: 2 }] },
                { superior: [{ texto: 'Miami Dolphins', cols: 8, rows: 2 }] },
            ]
        },
        {
            className: 'afl_bengals top1',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 18 }] },
                { veces: 6, superior: [{ texto: 'Cincinnati Bengals', cols: 8 }] },
                { superior: [{ texto: 'Cincinnati Bengals', cols: 10 }] },
            ]
        },
        {
            className: 'nfl_seattle',
            classNameInf: 'nfl_seattle',
            etapas: [
                { superior: [{ className: 'fila2 prev_liga', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila2 prev_liga linea_div', cols: 18, rows: 2 }] },
                { superior: [{ className: 'fila2 top2', cols: 2, rows: 2 }] },
                { superior: [{ className: 'fila2 top2 linea_div', cols: 6, rows: 2 }] },
                { veces: 4, superior: [{ className: 'top2', texto: 'Seattle Seahawks', cols: 7, rows: 2 }] },
                { superior: [{ className: 'top2', texto: 'Seattle Seahawks', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { className: 'top2', cols: 3 },
                        { className: 'top2', texto: '★' },
                        { className: 'top2', cols: 2 },
                    ],
                    inferior: [{
                        texto: 'Seattle Seahawks',
                        cols: 6
                    }]
                },
                { superior: [{ className: 'top2', texto: 'Seattle Seahawks', cols: 6, rows: 2 }] },
                {
                    superior: [
                        { className: 'top2', cols: 3 },
                        { className: 'top2', texto: '★' },

                    ],
                    inferior: [{
                        texto: 'Seattle Seahawks',
                        cols: 6
                    }]
                },
            ]
        },
        {
            className: 'nfl_tampa top1',
            classNameInf: 'nfl_tampa',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 20, rows: 2 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 6, rows: 2 }] },
                { veces: 5, superior: [{ texto: 'Tampa Bay Buccaneers', cols: 8, rows: 2 }] },
                // { superior: [{ texto: 'Tampa Bay Buccaneers', cols: 4, rows: 2 }] },
                {
                    superior: [
                        { cols: 4 },
                        { texto: '★' },
                        { cols: 5 },
                    ],
                    inferior: [{
                        texto: 'Tampa Bay Buccaneers',
                        cols: 10
                    }]
                },
                // { superior: [{ texto: 'Tampa Bay Buccaneers', cols: 2, rows: 2 }] },
            ]
        },
        {
            className: 'nfl_carolina top2',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 20 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 25 }] },
                { superior: [{ texto: 'Carolina Panthers (Clemson)', cols: 1 }] },
                {
                    superior: [{
                        className: 'nfl_carolina_chgname',
                        texto: 'Carolina Panthers (Charlotte)',
                        cols: 10
                    }]
                },
                { veces: 2, superior: [{ texto: 'Carolina Panthers (Charlotte)', cols: 10 }] },
                // { superior: [{ texto: 'Carolina Panthers (Charlotte)', cols: 4 }] },
            ]
        },
        {
            className: 'nfl_jax top1',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 20 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 25 }] },
                { veces: 3, superior: [{ texto: 'Jacksonville Jaguars', cols: 9 }] },
                { superior: [{ texto: 'Jacksonville Jaguars', cols: 4 }] },
            ]
        },
        {
            className: 'nfl_cleveland top2',
            etapas: [
                { superior: [{ className: 'fila2', cols: 19 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 20 }] },
                { superior: [{ className: 'fila2 linea_div', cols: 29 }] },
                { veces: 3, superior: [{ texto: 'Cleveland Browns', cols: 8 }] },
                { superior: [{ texto: 'Cleveland Browns', cols: 3 }] },
            ]
        },
        {
            className: 'nfl_houston top1',
            etapas: [
                { superior: [{ className: 'fila1', cols: 19 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 20 }] },
                { superior: [{ className: 'fila1 linea_div', cols: 32 }] },
                { veces: 3, superior: [{ texto: 'Houston Texans', cols: 8 }] },
                // { superior: [{ texto: 'Jacksonville Jaguars', cols: 4 }] },
            ]
        },
    ])
}

export default initNflTableYears;

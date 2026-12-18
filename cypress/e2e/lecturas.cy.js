/* eslint-disable no-undef */
// Cypress recorre la biblioteca como lo haría una persona.
// MSW responde el catálogo REST y los préstamos GraphQL.

const inicio = '/LecturasParaTodos/';

describe('Lecturas para Todos', () => {
  it('muestra el catálogo, las copias y un máximo de diez novelas', () => {
    cy.visit(inicio);
    cy.contains('Lecturas para Todos').should('be.visible');
    cy.contains('h1', 'Libros para leer estas fiestas').should('be.visible');
    cy.contains('h3', 'Cuento de Navidad').should('be.visible');
    cy.contains('ISBN 978-956-0001-01').should('be.visible');
    cy.contains('2 prestadas · 2 disponibles').should('be.visible');
    cy.contains('Ana Salazar y Bruno Peña').should('be.visible');
    cy.contains('10 de 12 libros').should('be.visible');
    cy.contains('La estantería del fondo once').should('not.exist');
    cy.contains('button', 'Siguiente').click();
    cy.contains('La estantería del fondo once').should('be.visible');
    cy.contains('La estantería del fondo doce').should('be.visible');
    cy.contains('Página 2 de 2').should('be.visible');
  });

  it('filtra por género y oculta el resto de los estantes', () => {
    cy.visit(inicio);
    cy.contains('h3', 'Cuento de Navidad').should('be.visible');
    cy.contains('button', 'Cuento').click();
    cy.contains('4 de 4 libros').should('be.visible');
    cy.contains('h3', 'El cascanueces').should('be.visible');
    cy.contains('h3', 'El principito').should('be.visible');
    cy.contains('h3', 'Don Quijote de la Mancha').should('not.exist');
    cy.contains('10 de 12 libros').should('not.exist');
  });

  it('abre un libro y muestra ISBN, lectores y fechas de préstamo', () => {
    cy.visit(inicio);
    cy.contains('h3', 'Cuento de Navidad').click();
    cy.contains('h1', 'Cuento de Navidad').should('be.visible');
    cy.contains('Charles Dickens').should('be.visible');
    cy.contains('ISBN 978-956-0001-01').should('be.visible');
    cy.contains('a', 'Ana Salazar').should('be.visible');
    cy.contains('Prestado el 1 dic 2026').should('be.visible');
    cy.contains('Devolución el 22 dic 2026').should('be.visible');
    cy.contains('a', 'Bruno Peña').should('be.visible');
  });

  it('muestra un libro agotado con las dos personas que lo tienen', () => {
    cy.visit(`${inicio}libros/crimen`);
    cy.contains('h1', 'Crimen y castigo').should('be.visible');
    cy.contains('Sin copias ahora').should('be.visible');
    cy.contains('2 prestadas · 0 disponibles').should('be.visible');
    cy.contains('a', 'Diego Muñoz').should('be.visible');
    cy.contains('a', 'Elena Vargas').should('be.visible');
    cy.contains('Prestado el 3 dic 2026').should('be.visible');
  });

  it('reúne en Lectores el nombre y los libros que cada persona tiene', () => {
    cy.visit(`${inicio}lectores`);
    cy.contains('h1', 'Lectores y préstamos').should('be.visible');
    cy.contains('h2', 'Ana Salazar').should('be.visible');
    cy.contains('4 libros en préstamo').should('be.visible');
    cy.contains('a', 'Neuromante').should('be.visible');
    cy.contains('ISBN 978-956-0005-03').should('be.visible');
    cy.contains('h2 a', 'Ana Salazar').click();
    cy.contains('h1', 'Ana Salazar').should('be.visible');
    cy.contains('a', 'Los miserables').should('be.visible');
  });

  it('busca un libro y un lector por nombre', () => {
    cy.visit(inicio);
    cy.contains('h3', 'Cuento de Navidad').should('be.visible');
    cy.get('input[placeholder="Buscar un libro por nombre"]').type('cascanueces');
    cy.contains('h3', 'El cascanueces').should('be.visible');
    cy.contains('1 de 1 libros').should('be.visible');
    cy.contains('h3', 'Cuento de Navidad').should('not.exist');
    cy.visit(`${inicio}lectores`);
    cy.get('input[placeholder="Buscar un lector por nombre"]').type('Ana');
    cy.contains('h2', 'Ana Salazar').should('be.visible');
    cy.contains('h2', 'Bruno Peña').should('not.exist');
  });

  it('explica una ruta que no existe y conserva el filtro al volver de una ficha', () => {
    cy.visit(`${inicio}fuera`);
    cy.contains('Esta página no está en la biblioteca').should('be.visible');
    cy.contains('a', 'Volver al catálogo').click();
    cy.contains('button', 'Poesía').click();
    cy.contains('h3', 'Hojas de hierba').click();
    cy.contains('a', 'Volver al catálogo').click();
    cy.contains('button', 'Poesía').should('have.attr', 'aria-pressed', 'true');
    cy.contains('h3', 'Cuento de Navidad').should('not.exist');
    cy.contains('h3', 'Antología de Navidad').should('be.visible');
  });
});

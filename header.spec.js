import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Header from "./src/Header";

describe("Componente Header", () => {
  test("debe recibir y mostrar el título como prop", () => {
    render(<Header title="Bienvenido a Te lo Vendo" />);
    const titulo = screen.getByText("Bienvenido a Te lo Vendo");
    expect(titulo).toBeInTheDocument();
  });

  test("debe recibir el título y el color como props", () => {
    render(<Header title="Productos" color="red" />);
    const titulo = screen.getByText("Productos");
    expect(titulo).toBeInTheDocument();
    expect(titulo.closest("header")).toHaveStyle("background-color: red");
  });
});

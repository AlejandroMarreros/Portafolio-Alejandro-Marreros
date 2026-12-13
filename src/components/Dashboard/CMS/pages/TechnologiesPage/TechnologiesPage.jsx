
import {
  Plus, Trash2, Copy, ArrowUp, ArrowDown,
  Cpu, Eye, EyeOff
} from "lucide-react";

import {
  technologiesData
} from "../../../../../data/technologiesData";

import { uid } from "../../contentUtils";

import "./TechnologiesPage.css";

export default function TechnologiesPage({
  portfolioData,
  setPortfolioData
}) {

  const items = Array.isArray(portfolioData.technologies)
    ? portfolioData.technologies
    : technologiesData;

  const change = (operation) => {
    setPortfolioData(previous => {
      const current = Array.isArray(previous.technologies)
        ? previous.technologies
        : technologiesData;

      return {
        ...previous,
        technologies: operation(current)
      };
    });
  };

  const add = () => {
    change(current => [
      ...current,
      {
        id: uid(),
        name: "Nueva tecnologia",
        icon: "",
        category: "Frontend",
        visible: true
      }
    ]);
  };

  const edit = (index, field, value) => {
    change(current =>
      current.map((item, position) =>
        position === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const duplicate = (index) => {
    change(current => [
      ...current,
      {
        ...current[index],
        id: uid(),
        name: current[index].name + " (copia)"
      }
    ]);
  };

  const remove = (index) => {
    if (!window.confirm(
      "¿Eliminar esta tecnologia del listado?"
    )) return;

    change(current =>
      current.filter((_, position) => position !== index)
    );
  };

  const move = (index, direction) => {

    change(current => {
      const target = index + direction;

      if (target < 0 || target >= current.length) {
        return current;
      }

      const next = [...current];

      [next[index], next[target]] =
        [next[target], next[index]];

      return next;
    });
  };

  return (
    <section className="dashboard-page">

      <div className="cms-module-heading">
        <div>
          <h1 className="dashboard-title">
            Tecnologias
          </h1>
          <p>
            Administra herramientas, categorias e iconos.
          </p>
        </div>

        <button
          type="button"
          className="btn-add"
          onClick={add}
        >
          <Plus size={18} /> Agregar tecnologia
        </button>
      </div>

      <div className="cms-technology-grid">

        {items.map((item, index) => (

          <article
            className="dashboard-card"
            key={item.id || index}
          >

            <div className="cms-technology-heading">
              <Cpu size={24} />
              <strong>{item.name}</strong>
            </div>

            <div className="cyber-form">

              <label className="form-group">
                <span className="form-label">Nombre</span>
                <input
                  className="cyber-input"
                  value={item.name || ""}
                  onChange={event =>
                    edit(index, "name", event.target.value)
                  }
                />
              </label>

              <label className="form-group">
                <span className="form-label">Icono o URL</span>
                <input
                  className="cyber-input"
                  value={item.icon || ""}
                  onChange={event =>
                    edit(index, "icon", event.target.value)
                  }
                />
              </label>

              <label className="form-group">
                <span className="form-label">Categoria</span>
                <select
                  className="cyber-select"
                  value={item.category || "Frontend"}
                  onChange={event =>
                    edit(index, "category", event.target.value)
                  }
                >
                  {[
                    "Frontend",
                    "Backend",
                    "Base de datos",
                    "DevOps",
                    "Herramientas",
                    "Otros"
                  ].map(category => (
                    <option key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

            </div>

            <div className="cms-record-actions">

              <button
                type="button"
                title="Subir posicion"
                aria-label="Subir posicion"
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                <ArrowUp size={18} />
              </button>

              <button
                type="button"
                title="Bajar posicion"
                aria-label="Bajar posicion"
                disabled={index === items.length - 1}
                onClick={() => move(index, 1)}
              >
                <ArrowDown size={18} />
              </button>

              <button
                type="button"
                title="Duplicar"
                aria-label="Duplicar"
                onClick={() => duplicate(index)}
              >
                <Copy size={18} />
              </button>

              <button
                type="button"
                title="Cambiar visibilidad"
                aria-label="Cambiar visibilidad"
                onClick={() =>
                  edit(index, "visible", item.visible === false)
                }
              >
                {item.visible === false
                  ? <EyeOff size={18} />
                  : <Eye size={18} />}
              </button>

              <button
                type="button"
                className="danger"
                title="Eliminar"
                aria-label="Eliminar"
                onClick={() => remove(index)}
              >
                <Trash2 size={18} />
              </button>

            </div>

          </article>

        ))}

      </div>

      {items.length === 0 && (
        <div className="dashboard-card">
          No hay tecnologias registradas.
        </div>
      )}

    </section>
  );
}

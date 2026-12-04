# Periodic Table of Elements

Explore all 118 elements in an interactive web-based Periodic Table. Each element includes a detailed description, discovery information, and a 3D Bohr-style atom model.

![Screenshot of the Periodic Table of Elements](img/preview_table.png)

## Features

- Browse all 118 elements in a standard periodic table layout.
- Search by element name, symbol, or atomic number.
- Filter elements by category.
- View atomic properties, electron configuration, shell distribution, discovery details, and a short description.
- Rotate the 3D atom model by dragging with a mouse or touch, or by using the arrow keys.
- Respect the system's reduced-motion preference.
- Explore a responsive layout with an animated background.

The atom model is an educational Bohr-style visualization. Its neutron count is approximate, based on the displayed atomic mass.

![Screenshot of the Periodic Table of Elements](img/preview_element.png)

## Getting started

This project has no build step or package dependencies. Run it from a local web server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`.

## Controls

- Select an element tile to open its details.
- Use the search field to find elements by name, symbol, or atomic number.
- Select a category in the legend to filter the table. Select it again to clear that filter.
- Use **Show all** to clear the search and category filter.
- In the detail panel, drag or touch the atom model to rotate it. Focus the model and use the arrow keys for keyboard rotation.
- Close the detail panel with its close button, by clicking outside it, or by pressing `Escape`. Use the panel arrows or keyboard left/right arrows to move between elements.

## License

This project is licensed under the [MIT License](https://choosealicense.com/licenses/mit/). You may use, copy, modify, publish, distribute, sublicense, and sell copies of the software, provided that the copyright and permission notice are included in copies or substantial portions. The software is provided without warranty.

# Portfolio Template

A simple, responsive single-page portfolio website with a scroll-aware navbar, light and dark themes, custom tabbed sections, a testimonials carousel, and a customization sidebar. Built with HTML, CSS, and JavaScript.

## Project Overview
 This template provides you with a fully functional one-page website that you can alter and access in a browser. You can observe how each interactive item functions because it is written in simple JavaScript.

The project was built to practice core front-end concepts:

- **Scroll events** to detect the current section and highlight the matching navbar link
- **DOM manipulation** to switch themes, render tabs, and control the carousel
- **Event handling** for clicks on tabs, buttons, and the sidebar
- **CSS custom properties** to change colors and fonts at runtime
- **Functions** to keep each feature in its own reusable piece of code

## Features

- Navbar links highlight automatically as you scroll to each section
- Light and dark themes, toggled by adding or removing the `dark` class on the `html` tag
- Portfolio section with custom tab navigation built from scratch, without Bootstrap's tab component
- Testimonials carousel with next and previous controls
- Settings sidebar (gear icon) for changing the color scheme and font
- Scroll-to-top button in the bottom-left corner that appears after you scroll down

## How It Works

1. **Scroll spy:** A scroll listener checks which section is currently in view and adds an `active` class to the matching navbar link.
2. **Theme switcher:** Adding the `dark` class to the `<html>` element activates the dark styles, which are defined as CSS variables. Removing the class returns the page to light mode.
3. **Portfolio tabs:** Clicking a tab button hides the other panels and shows the one that matches its `data-tab` value. The tabs use only JavaScript and CSS, with no Bootstrap tab plugin.
4. **Testimonials carousel:** A function tracks the current slide index and moves to the next or previous slide when the user clicks the controls.
5. **Customization sidebar:** The gear icon toggles a panel. Choosing a color scheme or font updates the CSS variables on the root element, so the whole page changes at once.
6. **Scroll-to-top:** The button is hidden at first. Once the user scrolls past a set distance, it appears, and clicking it smoothly scrolls the page back to the top.


## Technologies Used

- **HTML** for the page structure
- **CSS** for styling, theme variables, and layout
- **JavaScript** for scroll tracking, theming, tabs, the carousel, and the sidebar (logic)

'use client';

import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import { 
  FiMonitor, 
  FiTablet, 
  FiSmartphone, 
  FiDownload, 
  FiFileText, 
  FiShoppingBag, 
  FiArchive,
  FiBox,
  FiLayers,
  FiSettings,
  FiEdit3,
  FiZap,
  FiStar,
  FiHome,
  FiShoppingCart,
  FiPackage,
  FiSearch,
  FiAlertCircle,
  FiFileText as FiBlog,
  FiFile,
  FiList,
  FiGrid
} from 'react-icons/fi';
import IconSelector from '@/app/components/IconSelector';
import IconComponent from '@/app/components/IconComponent';
import { IconInfo, getIconByKey } from '@/app/lib/icon-converter';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface EditorProps {}

export default function Editor({}: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<any>(null);
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [isRedesigning, setIsRedesigning] = useState(false);
  const [redesignPrompt, setRedesignPrompt] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [pages, setPages] = useState([
    { id: 'page-1', name: 'Home', type: 'index', content: '', css: '' }
  ]);
  const [currentPageId, setCurrentPageId] = useState('page-1');
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [newPageName, setNewPageName] = useState('');
  const [selectedPageType, setSelectedPageType] = useState('');
  const [showIconSelector, setShowIconSelector] = useState(false);
  const [selectedIconInfo, setSelectedIconInfo] = useState<IconInfo | null>(null);
  const [useAIForNewPage, setUseAIForNewPage] = useState(true);
  const [isCreatingPage, setIsCreatingPage] = useState(false);

  // Shopify page types available
  const shopifyPageTypes = [
    { id: 'index', name: 'Home Page', description: 'Página principal de la tienda', icon: FiHome },
    { id: 'product', name: 'Product Page', description: 'Página de producto individual', icon: FiShoppingBag },
    { id: 'collection', name: 'Collection Page', description: 'Página de colección de productos', icon: FiPackage },
    { id: 'cart', name: 'Cart Page', description: 'Página del carrito de compras', icon: FiShoppingCart },
    { id: 'search', name: 'Search Page', description: 'Página de resultados de búsqueda', icon: FiSearch },
    { id: '404', name: '404 Error Page', description: 'Página de error 404', icon: FiAlertCircle },
    { id: 'blog', name: 'Blog Page', description: 'Lista de artículos del blog', icon: FiBlog },
    { id: 'article', name: 'Article Page', description: 'Artículo individual del blog', icon: FiFile },
    { id: 'page', name: 'Static Page', description: 'Página estática (About, Contact, etc.)', icon: FiFileText },
    { id: 'list-collections', name: 'Collections List', description: 'Lista de todas las colecciones', icon: FiList },
  ];

  useEffect(() => {
    if (!editorRef.current) return;

    const editorInstance = grapesjs.init({
      container: editorRef.current,
      height: '100%',
      width: '100%',
      fromElement: true,
      storageManager: false,
      assetManager: {
        assets: [],
        upload: false,
      },
      canvas: {
        styles: [
          // Allow inline styles to be preserved
        ]
      },
      domComponents: {
        // Preserve inline styles when generating HTML
      },
      blockManager: {
        appendTo: '.panel__left',
        blocks: [
          {
            id: 'section',
            label: '<b>Section</b>',
            attributes: { class: 'gjs-block-section' },
            content: `<section>
              <h1>This is a simple title</h1>
              <div>This is just a Lorem text: Lorem ipsum dolor sit amet</div>
            </section>`,
          },
          {
            id: 'div',
            label: 'Div',
            attributes: { class: 'gjs-block-div' },
            content: `<div>
              <div data-gjs-type="text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
            </div>`,
            select: true,
            activate: true,
          },
          {
            id: 'text',
            label: 'Text',
            content: '<div data-gjs-type="text">Insert your text here</div>',
          },
          {
            id: 'image',
            label: 'Image',
            select: true,
            content: { type: 'image' },
            activate: true,
          },
          {
            id: 'button',
            label: 'Button',
            content: '<button class="btn">Click me</button>',
          },
          {
            id: 'product-card',
            label: 'Product Card',
            content: `<div class="product-card" style="border: 1px solid #eee; border-radius: 8px; overflow: hidden; background: #fff; max-width: 300px;">
              <div class="product-card__image" style="height: 200px; background: #f5f5f5; display: flex; align-items: center; justify-content: center;">
                <span style="color: #999;">Product Image</span>
              </div>
              <div class="product-card__content" style="padding: 20px;">
                <h3 style="margin: 0 0 10px 0; font-size: 18px;">Product Title</h3>
                <p style="margin: 0 0 15px 0; color: #666;">Product description goes here</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: bold; font-size: 16px;">$99.99</span>
                  <button style="background: #000; color: #fff; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Add to Cart</button>
                </div>
              </div>
            </div>`,
          },
          {
            id: 'header',
            label: 'Header',
            content: `<div class="header" style="background-color: #ffffff; padding: 0; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; z-index: 50;">
              <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
                <div class="header__content" style="display: flex; justify-content: space-between; align-items: center; height: 70px;">
                  <!-- Logo/Brand -->
                  <div class="header__brand">
                    <a href="/" style="text-decoration: none; color: #111827;">
                      <h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">ShopiAura</h1>
                    </a>
                  </div>
                  
                  <!-- Navigation Menu -->
                  <nav class="header__navigation" style="display: flex; align-items: center;">
                    <ul style="display: flex; list-style: none; margin: 0; padding: 0; gap: 32px;">
                      <li><a href="/collections" style="text-decoration: none; color: #374151; font-weight: 500; font-size: 15px; transition: color 0.2s;">Collections</a></li>
                      <li><a href="/products" style="text-decoration: none; color: #374151; font-weight: 500; font-size: 15px; transition: color 0.2s;">Products</a></li>
                      <li><a href="/about" style="text-decoration: none; color: #374151; font-weight: 500; font-size: 15px; transition: color 0.2s;">About</a></li>
                      <li><a href="/contact" style="text-decoration: none; color: #374151; font-weight: 500; font-size: 15px; transition: color 0.2s;">Contact</a></li>
                    </ul>
                  </nav>
                  
                  <!-- Header Actions -->
                  <div class="header__actions" style="display: flex; align-items: center; gap: 20px;">
                    <a href="/search" style="text-decoration: none; color: #374151; font-size: 18px; padding: 8px; border-radius: 6px; transition: background-color 0.2s;" title="Search">🔍</a>
                    <a href="/account" style="text-decoration: none; color: #374151; font-size: 18px; padding: 8px; border-radius: 6px; transition: background-color 0.2s;" title="Account">👤</a>
                    <a href="/cart" style="text-decoration: none; color: #374151; font-size: 18px; padding: 8px; border-radius: 6px; transition: background-color 0.2s; position: relative;" title="Shopping Cart">
                      🛒
                      <span style="position: absolute; top: -2px; right: -2px; background: #ef4444; color: white; border-radius: 50%; width: 18px; height: 18px; font-size: 11px; display: flex; align-items: center; justify-content: center; font-weight: 600;">0</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>`,
          },
          {
            id: 'footer',
            label: 'Footer',
            content: `<div class="footer" style="background: #111827; color: #d1d5db; padding: 60px 0 30px; margin-top: 0;">
              <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
                <div class="footer__content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 48px; margin-bottom: 40px;">
                  <!-- Company Info -->
                  <div class="footer-block">
                    <h3 style="margin: 0 0 20px 0; font-size: 20px; font-weight: 700; color: #ffffff;">ShopiAura</h3>
                    <p style="margin: 0 0 20px 0; color: #9ca3af; line-height: 1.6;">Your trusted destination for quality products and exceptional service. We're committed to bringing you the best shopping experience.</p>
                    <div style="display: flex; gap: 16px;">
                      <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">📘</a>
                      <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">📷</a>
                      <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">🐦</a>
                      <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">💼</a>
                    </div>
                  </div>
                  
                  <!-- Quick Links -->
                  <div class="footer-block">
                    <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Quick Links</h4>
                    <ul style="list-style: none; padding: 0; margin: 0;">
                      <li style="margin-bottom: 12px;"><a href="/about" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">About Us</a></li>
                      <li style="margin-bottom: 12px;"><a href="/contact" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Contact</a></li>
                      <li style="margin-bottom: 12px;"><a href="/shipping" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Shipping Info</a></li>
                      <li style="margin-bottom: 12px;"><a href="/returns" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Returns</a></li>
                      <li style="margin-bottom: 12px;"><a href="/privacy" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Privacy Policy</a></li>
                    </ul>
                  </div>
                  
                  <!-- Customer Service -->
                  <div class="footer-block">
                    <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Customer Service</h4>
                    <ul style="list-style: none; padding: 0; margin: 0;">
                      <li style="margin-bottom: 12px;"><a href="/help" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Help Center</a></li>
                      <li style="margin-bottom: 12px;"><a href="/faq" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">FAQ</a></li>
                      <li style="margin-bottom: 12px;"><a href="/size-guide" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Size Guide</a></li>
                      <li style="margin-bottom: 12px;"><a href="/track-order" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Track Order</a></li>
                      <li style="margin-bottom: 12px;"><a href="/support" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Support</a></li>
                    </ul>
                  </div>
                  
                  <!-- Newsletter -->
                  <div class="footer-block">
                    <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Stay Updated</h4>
                    <p style="margin: 0 0 20px 0; color: #9ca3af; line-height: 1.6;">Subscribe to our newsletter for the latest updates, exclusive offers, and new product launches.</p>
                    <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                      <input type="email" placeholder="Enter your email" style="flex: 1; padding: 12px; border: 1px solid #374151; border-radius: 6px; background: #1f2937; color: #d1d5db; font-size: 14px;">
                      <button style="background: #3b82f6; color: white; border: none; padding: 12px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Subscribe</button>
                    </div>
                    <p style="margin: 0; font-size: 12px; color: #6b7280;">We respect your privacy. Unsubscribe at any time.</p>
                  </div>
                </div>
                
                <!-- Footer Bottom -->
                <div class="footer__bottom" style="border-top: 1px solid #374151; padding-top: 30px; text-align: center;">
                  <p style="margin: 0; color: #6b7280; font-size: 14px;">© 2024 ShopiAura. All rights reserved. | Made with ❤️ for our customers</p>
                </div>
              </div>
            </div>`,
          },
          {
            id: 'icon',
            label: 'Icon',
            content: `<div class="icon-placeholder" style="display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; color: #374151; border: 2px dashed #d1d5db; border-radius: 4px; cursor: pointer;" data-icon-type="placeholder">
              <span style="font-size: 12px;">Icon</span>
            </div>`,
            select: true,
            activate: true,
          }
        ],
      },
      panels: {
        defaults: []
      },
      plugins: [],
      pluginsOpts: {},
      deviceManager: {
        devices: [
          {
            name: 'Desktop',
            width: '',
          },
          {
            name: 'Tablet',
            width: '768px',
            widthMedia: '992px',
          },
          {
            name: 'Mobile',
            width: '320px',
            widthMedia: '768px',
          }
        ]
      },
      layerManager: {
        appendTo: '.layers-container',
      },
      traitManager: {
        appendTo: '.traits-container',
      },
      selectorManager: {
        appendTo: '.styles-container'
      },
      styleManager: {
        appendTo: '.styles-container',
        sectors: [
          {
            name: 'Dimension',
            open: false,
            buildProps: ['width', 'min-height', 'padding'],
          },
          {
            name: 'Typography',
            open: false,
            buildProps: ['font-family', 'font-size', 'font-weight', 'color', 'text-align'],
          },
          {
            name: 'Decorations',
            open: false,
            buildProps: ['background-color', 'border-radius', 'border', 'box-shadow'],
          }
        ]
      }
    });

    // Apply custom editor styles - DARK THEME
    const customStyles = `
      /* Main editor container */
      .gjs-editor {
        background: #000000 !important;
        color: #ffffff !important;
      }
      
      /* Canvas area */
      .gjs-cv-canvas {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 8px !important;
        margin: 0 !important;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3) !important;
        overflow: hidden !important;
        position: relative !important;
        max-height: 100% !important;
      }
      
      /* Frame iframe */
      .gjs-frame {
        background: #1a1a1a !important;
        border-radius: 4px !important;
        overflow: hidden !important;
        max-height: 100% !important;
      }
      
      /* Panels styling */
      .gjs-pn-panel {
        background: #000000 !important;
        border: none !important;
        border-radius: 6px !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3) !important;
        color: #ffffff !important;
      }
      
      /* Block manager */
      .gjs-blocks-c {
        background: #111111 !important;
        border: none !important;
        border-radius: 6px !important;
      }
      
      .gjs-block {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 6px !important;
        width: 100% !important;
        height: 48px !important;
        min-height: 48px !important;
        padding: 12px 16px !important;
        margin: 0 0 8px 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 14px !important;
        font-weight: 500 !important;
        transition: all 0.2s ease !important;
        cursor: pointer !important;
        color: #ffffff !important;
      }
      
      .gjs-block:hover {
        border: none !important;
        box-shadow: 0 2px 4px rgba(96, 165, 250, 0.2) !important;
        transform: translateY(-1px) !important;
        background: #222222 !important;
      }
      
      /* Layer manager */
      .gjs-layers-c {
        background: #111111 !important;
        border: none !important;
        border-radius: 6px !important;
      }
      
      .gjs-layer {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        cursor: pointer !important;
        transition: all 0.2s ease !important;
        color: #ffffff !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      
      .gjs-layer:hover {
        background: #222222 !important;
        border: none !important;
      }
      
      .gjs-layer.gjs-layer-selected {
        background: #1e3a8a !important;
        border: none !important;
      }
      
      /* Style manager */
      .gjs-sm-sectors {
        background: #111111 !important;
        border: none !important;
        border-radius: 6px !important;
        padding: 0 !important;
      }
      
      .gjs-sm-sector {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      
      .gjs-sm-title {
        background: #111111 !important;
        border: none !important;
        color: #ffffff !important;
        font-weight: 600 !important;
        padding: 0 !important;
        cursor: pointer !important;
        transition: background 0.2s ease !important;
      }
      
      .gjs-sm-title:hover {
        background: #222222 !important;
      }
      
      .gjs-sm-properties {
        background: #1a1a1a !important;
        padding: 0 !important;
      }
      
      .gjs-sm-property {
        background: #111111 !important;
        border: none !important;
        border-radius: 4px !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #ffffff !important;
      }
      
      /* Trait manager */
      .gjs-trt-trait {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #ffffff !important;
      }
      
      /* Form elements */
      .gjs-field {
        background: #111111 !important;
        border: none !important;
        border-radius: 4px !important;
        padding: 0 !important;
        color: #ffffff !important;
        font-size: 14px !important;
        margin: 0 !important;
      }
      
      .gjs-field:focus {
        outline: none !important;
        border: none !important;
        box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;
      }
      
      .gjs-field-options {
        background: #111111 !important;
        border: none !important;
        border-radius: 4px !important;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3) !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      
      /* Buttons */
      .gjs-btn {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        color: #ffffff !important;
        padding: 0 !important;
        cursor: pointer !important;
        transition: all 0.2s ease !important;
        font-size: 14px !important;
        margin: 0 !important;
      }
      
      .gjs-btn:hover {
        background: #222222 !important;
        border: none !important;
        color: #60a5fa !important;
      }
      
      .gjs-btn-primary {
        background: #3b82f6 !important;
        border: none !important;
        color: #ffffff !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      
      .gjs-btn-primary:hover {
        background: #2563eb !important;
        border: none !important;
      }
      
      /* Device buttons */
      .gjs-pn-devices-c {
        background: #111111 !important;
        border: none !important;
        border-radius: 6px !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      
      .gjs-pn-device {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        color: #ffffff !important;
        padding: 0 !important;
        margin: 0 !important;
        cursor: pointer !important;
        transition: all 0.2s ease !important;
      }
      
      .gjs-pn-device:hover {
        background: #222222 !important;
        border: none !important;
        color: #60a5fa !important;
      }
      
      .gjs-pn-device.gjs-pn-active {
        background: #3b82f6 !important;
        border: none !important;
        color: #ffffff !important;
      }
      
      /* Badge */
      .gjs-badge {
        background: #3b82f6 !important;
        color: #ffffff !important;
        border-radius: 12px !important;
        font-size: 12px !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      
      /* Resizer */
      .gjs-resizer {
        border: none !important;
        background: #60a5fa !important;
      }
      
      /* Toolbar */
      .gjs-toolbar {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 6px !important;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3) !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      
      .gjs-toolbar-item {
        background: #1a1a1a !important;
        border: none !important;
        border-radius: 4px !important;
        color: #ffffff !important;
        padding: 0 !important;
        margin: 0 !important;
        cursor: pointer !important;
        transition: all 0.2s ease !important;
      }
      
      .gjs-toolbar-item:hover {
        background: #222222 !important;
        border: none !important;
        color: #60a5fa !important;
      }
      
      /* Scrollbars */
      .gjs-pn-panel ::-webkit-scrollbar {
        width: 6px !important;
      }
      
      .gjs-pn-panel ::-webkit-scrollbar-track {
        background: #111111 !important;
        border-radius: 3px !important;
      }
      
      .gjs-pn-panel ::-webkit-scrollbar-thumb {
        background: #333333 !important;
        border-radius: 3px !important;
      }
      
      .gjs-pn-panel ::-webkit-scrollbar-thumb:hover {
        background: #444444 !important;
      }
      
      /* Text colors */
      .gjs-sm-title,
      .gjs-layer-title,
      .gjs-trt-title,
      .gjs-block-label {
        color: #ffffff !important;
      }
      
      /* Override any remaining light colors */
      .gjs-editor * {
        color: #ffffff !important;
      }
      
      /* Ensure iframe content stays within bounds */
      .gjs-frame iframe {
        max-height: 100% !important;
        overflow: hidden !important;
      }
      
      /* Prevent content overflow in canvas */
      .gjs-cv-canvas iframe {
        max-height: 100% !important;
        overflow: hidden !important;
      }
    `;

    // Inject custom styles
    const styleElement = document.createElement('style');
    styleElement.textContent = customStyles;
    document.head.appendChild(styleElement);

    // Get current page content
    const currentPage = pages.find(p => p.id === currentPageId);
    const pageContent = currentPage?.content || (currentPage?.type === 'index' ? `
      <!-- HEADER SECTION -->
      <header class="header">
        <div class="page-width">
          <div class="header__content">
            <!-- Logo/Brand -->
            <div class="header__brand">
              <a href="/">
                <h1>ShopiAura</h1>
              </a>
            </div>
            
            <!-- Navigation Menu -->
            <nav class="header__navigation">
              <ul>
                <li><a href="/collections">Collections</a></li>
                <li><a href="/products">Products</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </nav>
            
            <!-- Header Actions -->
            <div class="header__actions">
              <a href="/search" title="Search">🔍</a>
              <a href="/account" title="Account">👤</a>
              <a href="/cart" title="Shopping Cart">
                🛒
                <span>0</span>
              </a>
            </div>
          </div>
        </div>
      </header>
      
      <!-- MAIN CONTENT SECTION -->
      <main class="main-content" style="min-height: calc(100vh - 200px); background: #f9fafb;">
        <!-- Hero Section -->
        <section class="hero-section" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 80px 0; text-align: center; color: white;">
          <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
            <h2 style="font-size: 48px; font-weight: 700; margin: 0 0 20px 0; letter-spacing: -1px;">Welcome to ShopiAura</h2>
            <p style="font-size: 20px; margin: 0 0 40px 0; opacity: 0.9; max-width: 600px; margin-left: auto; margin-right: auto;">Discover amazing products with exceptional quality and unbeatable prices</p>
            <button style="background: white; color: #667eea; border: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; transition: transform 0.2s;">Shop Now</button>
          </div>
        </section>
        
        <!-- Products Section -->
        <section class="products-section" style="padding: 80px 0;">
          <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
            <div style="text-align: center; margin-bottom: 60px;">
              <h3 style="font-size: 36px; font-weight: 700; margin: 0 0 16px 0; color: #111827;">Featured Products</h3>
              <p style="font-size: 18px; color: #6b7280; margin: 0;">Handpicked items just for you</p>
            </div>
            
            <div class="product-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px;">
              <!-- Product Card 1 -->
              <div class="product-card" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: transform 0.3s, box-shadow 0.3s;">
                <div class="product-card__image" style="height: 240px; background: linear-gradient(45deg, #f3f4f6, #e5e7eb); display: flex; align-items: center; justify-content: center; position: relative;">
                  <span style="color: #9ca3af; font-size: 16px; font-weight: 500;">Product Image</span>
                  <div style="position: absolute; top: 12px; right: 12px; background: #ef4444; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">NEW</div>
                </div>
                <div class="product-card__content" style="padding: 24px;">
                  <h4 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #111827;">Premium Wireless Headphones</h4>
                  <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px; line-height: 1.5;">High-quality sound with noise cancellation technology</p>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 700; font-size: 20px; color: #111827;">$299.99</span>
                    <button style="background: #111827; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Add to Cart</button>
                  </div>
                </div>
              </div>
              
              <!-- Product Card 2 -->
              <div class="product-card" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: transform 0.3s, box-shadow 0.3s;">
                <div class="product-card__image" style="height: 240px; background: linear-gradient(45deg, #f3f4f6, #e5e7eb); display: flex; align-items: center; justify-content: center; position: relative;">
                  <span style="color: #9ca3af; font-size: 16px; font-weight: 500;">Product Image</span>
                  <div style="position: absolute; top: 12px; right: 12px; background: #10b981; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">SALE</div>
                </div>
                <div class="product-card__content" style="padding: 24px;">
                  <h4 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #111827;">Smart Fitness Watch</h4>
                  <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px; line-height: 1.5;">Track your health and fitness goals with precision</p>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-weight: 700; font-size: 20px; color: #111827;">$199.99</span>
                      <span style="color: #6b7280; text-decoration: line-through; font-size: 16px;">$249.99</span>
                    </div>
                    <button style="background: #111827; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Add to Cart</button>
                  </div>
                </div>
              </div>
              
              <!-- Product Card 3 -->
              <div class="product-card" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: transform 0.3s, box-shadow 0.3s;">
                <div class="product-card__image" style="height: 240px; background: linear-gradient(45deg, #f3f4f6, #e5e7eb); display: flex; align-items: center; justify-content: center;">
                  <span style="color: #9ca3af; font-size: 16px; font-weight: 500;">Product Image</span>
                </div>
                <div class="product-card__content" style="padding: 24px;">
                  <h4 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #111827;">Eco-Friendly Water Bottle</h4>
                  <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px; line-height: 1.5;">Sustainable and durable for your daily hydration</p>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 700; font-size: 20px; color: #111827;">$29.99</span>
                    <button style="background: #111827; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Add to Cart</button>
                  </div>
                </div>
              </div>
              
              <!-- Product Card 4 -->
              <div class="product-card" style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: transform 0.3s, box-shadow 0.3s;">
                <div class="product-card__image" style="height: 240px; background: linear-gradient(45deg, #f3f4f6, #e5e7eb); display: flex; align-items: center; justify-content: center;">
                  <span style="color: #9ca3af; font-size: 16px; font-weight: 500;">Product Image</span>
                </div>
                <div class="product-card__content" style="padding: 24px;">
                  <h4 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #111827;">Minimalist Backpack</h4>
                  <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 14px; line-height: 1.5;">Perfect for work, travel, and everyday adventures</p>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 700; font-size: 20px; color: #111827;">$89.99</span>
                    <button style="background: #111827; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
        <!-- FOOTER SECTION -->
        <div class="footer" style="background: #111827; color: #d1d5db; padding: 60px 0 30px; margin-top: 0;">
          <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
            <div class="footer__content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 48px; margin-bottom: 40px;">
              <!-- Company Info -->
              <div class="footer-block">
                <h3 style="margin: 0 0 20px 0; font-size: 20px; font-weight: 700; color: #ffffff;">ShopiAura</h3>
                <p style="margin: 0 0 20px 0; color: #9ca3af; line-height: 1.6;">Your trusted destination for quality products and exceptional service. We're committed to bringing you the best shopping experience.</p>
                <div style="display: flex; gap: 16px;">
                  <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">📘</a>
                  <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">📷</a>
                  <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">🐦</a>
                  <a href="#" style="color: #9ca3af; font-size: 20px; text-decoration: none; transition: color 0.2s;">💼</a>
                </div>
              </div>
              
              <!-- Quick Links -->
              <div class="footer-block">
                <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Quick Links</h4>
                <ul style="list-style: none; padding: 0; margin: 0;">
                  <li style="margin-bottom: 12px;"><a href="/about" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">About Us</a></li>
                  <li style="margin-bottom: 12px;"><a href="/contact" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Contact</a></li>
                  <li style="margin-bottom: 12px;"><a href="/shipping" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Shipping Info</a></li>
                  <li style="margin-bottom: 12px;"><a href="/returns" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Returns</a></li>
                  <li style="margin-bottom: 12px;"><a href="/privacy" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Privacy Policy</a></li>
                </ul>
              </div>
              
              <!-- Customer Service -->
              <div class="footer-block">
                <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Customer Service</h4>
                <ul style="list-style: none; padding: 0; margin: 0;">
                  <li style="margin-bottom: 12px;"><a href="/help" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Help Center</a></li>
                  <li style="margin-bottom: 12px;"><a href="/faq" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">FAQ</a></li>
                  <li style="margin-bottom: 12px;"><a href="/size-guide" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Size Guide</a></li>
                  <li style="margin-bottom: 12px;"><a href="/track-order" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Track Order</a></li>
                  <li style="margin-bottom: 12px;"><a href="/support" style="color: #9ca3af; text-decoration: none; transition: color 0.2s;">Support</a></li>
                </ul>
              </div>
              
              <!-- Newsletter -->
              <div class="footer-block">
                <h4 style="margin: 0 0 20px 0; font-size: 16px; font-weight: 600; color: #ffffff;">Stay Updated</h4>
                <p style="margin: 0 0 20px 0; color: #9ca3af; line-height: 1.6;">Subscribe to our newsletter for the latest updates, exclusive offers, and new product launches.</p>
                <div style="display: flex; gap: 8px; margin-bottom: 20px;">
                  <input type="email" placeholder="Enter your email" style="flex: 1; padding: 12px; border: 1px solid #374151; border-radius: 6px; background: #1f2937; color: #d1d5db; font-size: 14px;">
                  <button style="background: #3b82f6; color: white; border: none; padding: 12px 20px; border-radius: 6px; cursor: pointer; font-weight: 500; transition: background-color 0.2s;">Subscribe</button>
                </div>
                <p style="margin: 0; font-size: 12px; color: #6b7280;">We respect your privacy. Unsubscribe at any time.</p>
              </div>
            </div>
            
            <!-- Footer Bottom -->
            <div class="footer__bottom" style="border-top: 1px solid #374151; padding-top: 30px; text-align: center;">
              <p style="margin: 0; color: #6b7280; font-size: 14px;">© 2024 ShopiAura. All rights reserved. | Made with ❤️ for our customers</p>
            </div>
            </div>
        </div>
    ` : '');

    // Configure GrapesJS to preserve inline styles
    editorInstance.DomComponents.getType('default').model.prototype.toHTML = function() {
      const tagName = this.get('tagName');
      const attributes = this.getAttributes();
      const style = this.getStyle();
      
      // Preserve inline styles
      if (Object.keys(style).length > 0) {
        attributes.style = this.styleToString(style);
      }
      
      const content = this.get('content');
      const components = this.get('components');
      
      // Convert attributes to string
      const attrsStr = Object.keys(attributes)
        .map(key => `${key}="${attributes[key]}"`)
        .join(' ');
      
      if (components && components.length > 0) {
        const innerHTML = components.map((comp: any) => comp.toHTML()).join('');
        return `<${tagName}${attrsStr ? ' ' + attrsStr : ''}>${innerHTML}</${tagName}>`;
      } else {
        return `<${tagName}${attrsStr ? ' ' + attrsStr : ''}>${content || ''}</${tagName}>`;
      }
    };

    console.log('🔍 DEBUG: Loading pageContent with length:', pageContent.length);
    console.log('🔍 DEBUG: Template contains style=:', pageContent.includes('style='));
    console.log('🔍 DEBUG: Template preview:', pageContent.substring(0, 500) + '...');
    
    editorInstance.setComponents(pageContent);
    editorInstance.setStyle(currentPage?.css || (currentPage?.type === 'index' ? `
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        line-height: 1.6;
        color: #111827;
        background-color: #ffffff;
      }
      
      .page-width {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
      }
      
      /* Header Styles */
      .header {
        background-color: #ffffff;
        padding: 0;
        border-bottom: 1px solid #e5e7eb;
        position: sticky;
        top: 0;
        z-index: 50;
      }
      
      .header__content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 70px;
      }
      
      .header__brand a {
        text-decoration: none;
        color: #111827;
      }
      
      .header__brand h1 {
        margin: 0;
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.5px;
      }
      
      .header__navigation {
        display: flex;
        align-items: center;
      }
      
      .header__navigation ul {
        display: flex;
        list-style: none;
        margin: 0;
        padding: 0;
        gap: 32px;
      }
      
      .header__navigation a {
        text-decoration: none;
        color: #374151;
        font-weight: 500;
        font-size: 15px;
        transition: color 0.2s;
      }
      
      .header__actions {
        display: flex;
        align-items: center;
        gap: 20px;
      }
      
      .header__actions a {
        text-decoration: none;
        color: #374151;
        font-size: 18px;
        padding: 8px;
        border-radius: 6px;
        transition: background-color 0.2s;
      }
      
      /* Hero Section Styles */
      .hero-section {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 80px 0;
        text-align: center;
      }
      
      .hero-section h2 {
        font-size: 48px;
        font-weight: 700;
        margin: 0 0 20px 0;
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      }
      
      .hero-section p {
        font-size: 20px;
        margin: 0 0 30px 0;
        opacity: 0.9;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
      
      .hero-section a {
        background: white;
        color: #667eea;
        padding: 15px 30px;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 600;
        font-size: 16px;
        transition: transform 0.2s, box-shadow 0.2s;
        display: inline-block;
        margin: 0 10px;
      }
      
      /* Products Section Styles */
      .products-section {
        padding: 80px 0;
        background-color: #f8fafc;
      }
      
      .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 30px;
      }
      
      .product-card {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s, box-shadow 0.2s;
        cursor: pointer;
      }
      
      .product-card__image {
        height: 200px;
        background: linear-gradient(45deg, #f3f4f6, #e5e7eb);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .product-card__content {
        padding: 20px;
      }
      
      .product-card h4 {
        margin: 0 0 10px 0;
        font-size: 18px;
        font-weight: 600;
        color: #111827;
      }
      
      .product-card p {
        margin: 0 0 15px 0;
        color: #6b7280;
        font-size: 14px;
        line-height: 1.5;
      }
      
      .product-card button {
        background: #111827;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 500;
        transition: background-color 0.2s;
      }
      
      /* Footer Styles */
      .footer {
        background: #111827;
        color: #d1d5db;
        padding: 60px 0 30px;
        margin-top: 0;
      }
      
      .footer__content {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 48px;
        margin-bottom: 40px;
      }
      
      .footer-block h3 {
        margin: 0 0 20px 0;
        font-size: 20px;
        font-weight: 700;
        color: #ffffff;
      }
      
      .footer-block h4 {
        margin: 0 0 20px 0;
        font-size: 16px;
        font-weight: 600;
        color: #ffffff;
      }
      
      .footer-block p {
        margin: 0 0 20px 0;
        color: #9ca3af;
        line-height: 1.6;
      }
      
      .footer-block ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      
      .footer-block li {
        margin-bottom: 12px;
      }
      
      .footer-block a {
        color: #9ca3af;
        text-decoration: none;
        transition: color 0.2s;
      }
      
      .footer__bottom {
        border-top: 1px solid #374151;
        padding-top: 30px;
        text-align: center;
      }
      
      .footer__bottom p {
        margin: 0;
        color: #6b7280;
        font-size: 14px;
      }
    ` : '') + (currentPage?.css || ''));
    

    // Add device commands
    editorInstance.Commands.add('set-device-desktop', {
      run: (editor: any) => editor.setDevice('Desktop'),
    });
    editorInstance.Commands.add('set-device-tablet', {
      run: (editor: any) => editor.setDevice('Tablet'),
    });
    editorInstance.Commands.add('set-device-mobile', {
      run: (editor: any) => editor.setDevice('Mobile'),
    });

    // Track component selection
    editorInstance.on('component:selected', (component: any) => {
      setSelectedComponent(component);
      
      // Check if it's an icon placeholder
      if (component.getAttributes()['data-icon-type'] === 'placeholder') {
        setShowIconSelector(true);
      }
    });

    // Track content changes to update header/footer detection
    editorInstance.on('component:add', (component: any) => {
      console.log('Component added:', component);
      console.log('Component type:', component.get('type'));
      console.log('Component tagName:', component.get('tagName'));
      console.log('Component content:', component.get('content'));
      
      // Check if it's an icon component and render it
      const el = component.getEl();
      if (el && el.getAttribute('data-icon-type') === 'react-icon') {
        renderIconComponent(el);
      }
      
      // Update page content without setTimeout
      updateCurrentPageContent();
    });

    editorInstance.on('component:remove', () => {
      // Update page content without setTimeout
      updateCurrentPageContent();
    });

    setEditor(editorInstance);

    // Initialize the first page with the default content
    setTimeout(() => {
      if (editorInstance && editorInstance.getHtml) {
        const html = editorInstance.getHtml();
        const css = editorInstance.getCss();
        
        setPages(prevPages => 
          prevPages.map(page => 
            page.id === currentPageId 
              ? { ...page, content: html, css: css || '' }
              : page
          )
        );
      }
    }, 100);

    return () => {
      editorInstance.destroy();
    };
  }, [currentPageId]);

  const handleRedesign = async () => {
    if (!selectedComponent || !redesignPrompt.trim()) return;

    setIsRedesigning(true);
    
    // Add loading animation to selected component
    const componentEl = selectedComponent.getEl();
    if (componentEl) {
      componentEl.style.position = 'relative';
      componentEl.style.overflow = 'hidden';
      
      // Create skeleton overlay
      const skeleton = document.createElement('div');
      skeleton.id = 'redesign-skeleton';
      skeleton.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: skeleton-loading 1.5s infinite;
        z-index: 1000;
        pointer-events: none;
      `;
      
      // Add CSS animation if not already added
      if (!document.getElementById('skeleton-animation-style')) {
        const style = document.createElement('style');
        style.id = 'skeleton-animation-style';
        style.textContent = `
          @keyframes skeleton-loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `;
        document.head.appendChild(style);
      }
      
      componentEl.appendChild(skeleton);
    }
    
    try {
      const componentHtml = selectedComponent.getInnerHTML();
      const componentCss = selectedComponent.getStyle();

      const response = await fetch('/api/redesign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          html: componentHtml,
          css: componentCss,
          prompt: redesignPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to redesign component');
      }

      const { redesignedHtml } = await response.json();
      
      console.log('=== REPLACING COMPONENT ===');
      console.log('Selected component:', selectedComponent);
      console.log('Replacing with HTML:', redesignedHtml);
      
      // Use replaceWith to replace the component in place
      const newComponents = selectedComponent.replaceWith(redesignedHtml);
      
      console.log('=== AFTER REPLACEMENT ===');
      console.log('New components:', newComponents);
      
      // Get the first component from the array
      const newComponent = Array.isArray(newComponents) ? newComponents[0] : newComponents;
      
      console.log('New component:', newComponent);
      console.log('New component type:', newComponent?.get('type'));
      console.log('New component tagName:', newComponent?.get('tagName'));

      // Select the new component
      if (newComponent) {
        editor.select(newComponent);
      }

      // Refresh editor
      editor.refresh();
      
      setRedesignPrompt('');
    } catch (error) {
      console.error('Error redesigning component:', error);
      alert('Error redesigning component. Please try again.');
    } finally {
      // Remove skeleton animation
      const skeleton = document.getElementById('redesign-skeleton');
      if (skeleton) {
        skeleton.remove();
      }
      
      setIsRedesigning(false);
    }
  };

  const handleExport = async () => {
    if (!editor) return;

    try {
      setIsExporting(true);
      const html = editor.getHtml();
      const css = editor.getCss();

      const response = await fetch('/api/export-liquid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pages: [{
            id: currentPageId,
            name: pages.find(p => p.id === currentPageId)?.name || 'Home',
            html,
            css,
            components: []
          }]
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to export theme');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shopify-theme.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error exporting theme:', error);
      alert('Error exporting theme. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportHTML = async () => {
    if (!editor) return;

    try {
      setIsExporting(true);
      const html = editor.getHtml();
      const css = editor.getCss();

      const response = await fetch('/api/export-html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          html,
          css,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to export HTML components');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shopify-components.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error exporting HTML components:', error);
      alert('Error exporting HTML components. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportLiquid = async () => {
    if (!editor) return;

    try {
      setIsExporting(true);
      
      // Save current page content before exporting
      saveCurrentPage();
      
      // Get current content from editor as fallback
      const currentHtml = editor.getHtml();
      const currentCss = editor.getCss();
      
      // Prepare pages data for export
      const pagesData = pages.map(page => {
        // Always use current editor content for the current page, fallback to saved content for others
        let pageHtml, pageCss;
        
        if (page.id === currentPageId) {
          // For current page, always use editor content
          pageHtml = currentHtml;
          pageCss = currentCss;
          console.log(`🔍 DEBUG: Using CURRENT EDITOR content for page ${page.name}`);
        } else {
          // For other pages, use saved content
          pageHtml = page.content || '';
          pageCss = page.css || '';
          console.log(`🔍 DEBUG: Using SAVED content for page ${page.name}`);
        }
        
        console.log(`🔍 DEBUG: Page ${page.name} - HTML length: ${pageHtml.length}, CSS length: ${pageCss.length}`);
        const components = pageHtml ? extractComponents(pageHtml, pageCss) : [];
        console.log(`🔍 DEBUG: Extracted ${components.length} components for page ${page.name}`);
        return {
          name: page.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-page$/, ''),
          html: pageHtml,
          css: pageCss,
          components: components
        };
      });

      const response = await fetch('/api/export-liquid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pages: pagesData,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to export Shopify theme');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shopify-theme.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error exporting Shopify theme:', error);
      alert('Error exporting Shopify theme. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleIconSelect = (iconInfo: IconInfo) => {
    if (!editor || !selectedComponent) return;

    // Create a container div with the icon data attributes
    const container = document.createElement('div');
    container.style.display = 'inline-flex';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.width = '24px';
    container.style.height = '24px';
    container.style.color = '#374151';
    container.setAttribute('data-icon-type', 'react-icon');
    container.setAttribute('data-icon-category', iconInfo.category);
    container.setAttribute('data-icon-name', iconInfo.name);
    container.setAttribute('data-icon-prefix', iconInfo.prefix);
    
    // Add a placeholder text that will be replaced by React
    container.textContent = iconInfo.prefix + iconInfo.name;

    // Replace the component content directly
    selectedComponent.set('content', container.outerHTML);
    
    // Update the component attributes
    selectedComponent.setAttributes({
      'data-icon-type': 'react-icon',
      'data-icon-category': iconInfo.category,
      'data-icon-name': iconInfo.name,
      'data-icon-prefix': iconInfo.prefix
    });

    // Render the React component
    setTimeout(() => {
      const el = selectedComponent.getEl();
      if (el) {
        renderIconComponent(el);
      }
    }, 100);

    // Close the selector
    setShowIconSelector(false);
    setSelectedIconInfo(null);
  };

  const handleIconSelectorClose = () => {
    setShowIconSelector(false);
    setSelectedIconInfo(null);
  };

  const renderIconComponent = (element: HTMLElement) => {
    const category = element.getAttribute('data-icon-category');
    const name = element.getAttribute('data-icon-name');
    const prefix = element.getAttribute('data-icon-prefix');
    
    if (category && name && prefix) {
      const iconInfo = getIconByKey(category, name);
      if (iconInfo) {
        // Create a React element for the icon
        const iconElement = React.createElement(IconComponent, {
          iconInfo,
          size: 24,
          color: 'currentColor'
        });

        // Clear the element and render the React component
        element.innerHTML = '';
        const root = ReactDOM.createRoot(element);
        root.render(iconElement);
      }
    }
  };

  // Page management functions
  const saveCurrentPage = () => {
    if (!editor) return;
    
    const html = editor.getHtml();
    const css = editor.getCss();
    
    console.log(`🔍 DEBUG: Saving page ${currentPageId} - HTML length: ${html.length}, CSS length: ${css.length}`);
    console.log(`🔍 DEBUG: CSS preview:`, css.substring(0, 200) + '...');
    
    setPages(prevPages => 
      prevPages.map(page => 
        page.id === currentPageId 
          ? { ...page, content: html, css: css }
          : page
      )
    );
  };

  const updateCurrentPageContent = () => {
    if (!editor) return;
    
    try {
      const html = editor.getHtml();
      const currentPage = pages.find(p => p.id === currentPageId);
      if (currentPage) {
        setPages(prevPages => 
          prevPages.map(page => 
            page.id === currentPageId 
              ? { ...page, content: html }
              : page
          )
        );
      }
    } catch (error) {
      console.warn('Error updating page content:', error);
    }
  };

  const switchToPage = (pageId: string) => {
    if (pageId === currentPageId) return;
    
    // Guardar contenido de página actual si hay editor
    if (editor) {
      saveCurrentPage();
    }
    
    // Cambiar ID de página actual (esto recreará el editor)
    setCurrentPageId(pageId);
  };

  const createNewPage = async () => {
    if (!selectedPageType || isCreatingPage) return;
    
    // Validar duplicados
    const existingPage = pages.find(page => page.type === selectedPageType);
    if (existingPage) {
      return; // No crear si ya existe
    }
    
    const pageType = shopifyPageTypes.find(type => type.id === selectedPageType);
    const pageName = newPageName || (pageType ? pageType.name : 'New Page');
    
    let pageContent = '';
    let pageCSS = '';
    
    if (useAIForNewPage) {
      try {
        setIsCreatingPage(true);
        
        const response = await fetch('/api/create-page', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            pageType: selectedPageType,
            pageName: pageName,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to create page with AI');
        }

        const data = await response.json();
        pageContent = data.html || '';
        pageCSS = data.css || '';
        
        console.log('AI generated content:', pageContent);
        console.log('AI generated CSS:', pageCSS);
      } catch (error) {
        console.error('Error creating page with AI:', error);
        alert('Error creating page with AI. Creating empty page instead.');
        // Fallback to empty page
        pageContent = '';
        pageCSS = '';
      } finally {
        setIsCreatingPage(false);
      }
    }
    
    const newPage = {
      id: `page-${Date.now()}`,
      name: pageName,
      type: selectedPageType,
      content: pageContent,
      css: pageCSS
    };
    
    // Agregar la nueva página
    setPages(prevPages => [...prevPages, newPage]);
    
    // Limpiar el modal
    setNewPageName('');
    setSelectedPageType('');
    setShowNewPageModal(false);
    
    // Cambiar a la nueva página (esto recreará el editor)
    setCurrentPageId(newPage.id);
  };

  const deletePage = (pageId: string) => {
    if (pages.length <= 1) return; // Don't delete the last page
    
    const newPages = pages.filter(p => p.id !== pageId);
    setPages(newPages);
    
    // If we deleted the current page, switch to the first available page
    if (pageId === currentPageId) {
      switchToPage(newPages[0].id);
    }
  };

  // Header/Footer detection
  const detectHeaderFooter = (html: string) => {
    const cleanHtml = html.replace(/<\/?body[^>]*>/gi, '').replace(/<\/?html[^>]*>/gi, '');
    
    // More comprehensive detection patterns
    const headerPatterns = [
      /<(?:div|header)[^>]*class=["'][^"']*header[^"']*["'][^>]*>/gi,
      /<header[^>]*>/gi,
      /<div[^>]*class=["'][^"']*header[^"']*["'][^>]*>/gi
    ];
    
    const footerPatterns = [
      /<(?:div|footer)[^>]*class=["'][^"']*footer[^"']*["'][^>]*>/gi,
      /<footer[^>]*>/gi,
      /<div[^>]*class=["'][^"']*footer[^"']*["'][^>]*>/gi
    ];
    
    let headerMatches: string[] = [];
    let footerMatches: string[] = [];
    
    // Check all patterns for headers
    headerPatterns.forEach(pattern => {
      const matches = cleanHtml.match(pattern) || [];
      headerMatches = [...headerMatches, ...matches];
    });
    
    // Check all patterns for footers
    footerPatterns.forEach(pattern => {
      const matches = cleanHtml.match(pattern) || [];
      footerMatches = [...footerMatches, ...matches];
    });
    
    // Remove duplicates
    headerMatches = [...new Set(headerMatches)];
    footerMatches = [...new Set(footerMatches)];
    
    // Debug logging
    console.log('Header matches:', headerMatches);
    console.log('Footer matches:', footerMatches);
    console.log('Clean HTML preview:', cleanHtml.substring(0, 200));
    
    return {
      hasHeader: headerMatches.length > 0,
      hasFooter: footerMatches.length > 0,
      headerCount: headerMatches.length,
      footerCount: footerMatches.length
    };
  };

  // Check if we can add header/footer without creating duplicates
  const canAddHeader = () => {
    const currentPage = pages.find(p => p.id === currentPageId);
    if (!currentPage) return false;
    const status = detectHeaderFooter(currentPage.content);
    return status.headerCount === 0;
  };

  const canAddFooter = () => {
    const currentPage = pages.find(p => p.id === currentPageId);
    if (!currentPage) return false;
    const status = detectHeaderFooter(currentPage.content);
    return status.footerCount === 0;
  };

  const extractComponents = (html: string, css: string = '') => {
    const components = [];
    
    // Clean HTML - remove any body tags that might be included
    const cleanHtml = html.replace(/<\/?body[^>]*>/gi, '').replace(/<\/?html[^>]*>/gi, '');

    console.log(`🔍 DEBUG: extractComponents - HTML length: ${cleanHtml.length}, CSS length: ${css.length}`);
    console.log(`🔍 DEBUG: HTML contains 'style=': ${cleanHtml.includes('style=')}`);
    console.log(`🔍 DEBUG: HTML preview:`, cleanHtml.substring(0, 500) + '...');

    // Helper function to extract complete HTML element with proper nesting
    const extractElementByClass = (className: string, tagName: string = 'div') => {
      // Pattern to match opening tag with the class
      const openPattern = new RegExp(`<${tagName}[^>]*class=["'][^"']*${className}[^"']*["'][^>]*>`, 'i');
      const match = cleanHtml.match(openPattern);
      
      if (!match) return null;
      
      const startIndex = match.index!;
      const openTag = match[0];
      
      // Count opening and closing tags to find the complete element
      let depth = 1;
      let currentIndex = startIndex + openTag.length;
      let endIndex = -1;
      
      while (currentIndex < cleanHtml.length && depth > 0) {
        const nextOpen = cleanHtml.indexOf(`<${tagName}`, currentIndex);
        const nextClose = cleanHtml.indexOf(`</${tagName}>`, currentIndex);
        
        if (nextClose === -1) break;
        
        if (nextOpen !== -1 && nextOpen < nextClose) {
          depth++;
          currentIndex = nextOpen + 1;
        } else {
          depth--;
          if (depth === 0) {
            endIndex = nextClose + `</${tagName}>`.length;
            break;
          }
          currentIndex = nextClose + 1;
        }
      }
      
      if (endIndex !== -1) {
        return cleanHtml.substring(startIndex, endIndex);
      }
      
      return null;
    };

    // Extract header component - Pass CSS from editor
    const headerHtml = extractElementByClass('header', 'div');
    if (headerHtml) {
      console.log(`✅ Header extracted, has inline styles: ${headerHtml.includes('style=')}`);
      console.log(`🔍 Header HTML preview:`, headerHtml.substring(0, 300) + '...');
      console.log(`🔍 Header HTML full length:`, headerHtml.length);
      console.log(`🔍 Header HTML contains 'style=':`, headerHtml.includes('style='));
      
      // Ensure header has proper structure
      let finalHeaderHtml = headerHtml;
      if (!headerHtml.includes('class="header"')) {
        // Wrap in proper header container if missing
        finalHeaderHtml = `<div class="header">${headerHtml}</div>`;
        console.log(`🔧 Wrapped header in proper container`);
      }
      
      components.push({
        name: 'header',
        html: finalHeaderHtml,
        css: css  // Pass the CSS from editor
      });
    }

    // Extract hero section
    const heroHtml = extractElementByClass('hero-section', 'section');
    if (heroHtml) {
      console.log(`✅ Hero section extracted, has inline styles: ${heroHtml.includes('style=')}`);
      components.push({
        name: 'hero-section',
        html: heroHtml,
        css: css
      });
    }

    // Extract products section
    const productsHtml = extractElementByClass('products-section', 'section');
    if (productsHtml) {
      console.log(`✅ Products section extracted, has inline styles: ${productsHtml.includes('style=')}`);
      components.push({
        name: 'products-section',
        html: productsHtml,
        css: css
      });
    }

    // Extract footer component (check both div and footer tags)
    const footerDivHtml = extractElementByClass('footer', 'div');
    const footerTagHtml = extractElementByClass('footer', 'footer');
    const footerHtml = footerDivHtml || footerTagHtml;
    
    if (footerHtml) {
      console.log(`✅ Footer extracted, has inline styles: ${footerHtml.includes('style=')}`);
      components.push({
        name: 'footer',
        html: footerHtml,
        css: css
      });
    }

    return components;
  };

  return (
    <div className="min-h-screen bg-black dark">
      <style jsx global>{`
        .editor-row {
          display: flex;
          justify-content: flex-start;
          align-items: stretch;
          flex-wrap: nowrap;
          height: 100%;
          background: #000000;
        }
        
        .editor-canvas {
          flex-grow: 1;
          background: #000000;
          position: relative;
          overflow: hidden;
          height: 100%;
        }
        
        .panel__right {
          flex-basis: 320px;
          position: relative;
          overflow-y: auto;
          background: #000000;
          border-left: 1px solid #333333;
        }
        
        .panel__left {
          width: 100%;
          background: #000000;
          border-right: 1px solid #333333;
        }
        
        .gjs-block {
          width: 100%;
          height: 48px;
          min-height: 48px;
          padding: 12px 16px;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 500;
        }
        
        .gjs-cv-canvas {
          top: 0;
          width: 100%;
          height: 100%;
          background: #1a1a1a !important;
          overflow: hidden !important;
          position: relative !important;
        }
        
        .panel__switcher {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }
        
        .panel__switcher button {
          padding: 8px 12px;
          border: 1px solid #333333;
          background: #1a1a1a;
          color: #ffffff;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s ease;
          font-size: 14px;
          font-weight: 500;
        }
        
        .panel__switcher button:hover {
          border-color: #60a5fa;
          color: #60a5fa;
          background: #222222;
        }
        
        .panel__switcher button.active {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }
        
        .panel__devices {
          display: flex;
          gap: 8px;
        }
        
        .panel__devices button {
          padding: 8px 12px;
          border: 1px solid #333333;
          background: #1a1a1a;
          color: #ffffff;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s ease;
          font-size: 14px;
          font-weight: 500;
        }
        
        .panel__devices button:hover {
          border-color: #60a5fa;
          color: #60a5fa;
          background: #222222;
        }
        
        .panel__devices button.active {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }
        
        /* Override GrapesJS default theme */
        .gjs-editor {
          background: #000000 !important;
          color: #ffffff !important;
        }
        
        .gjs-cv-canvas {
          background: #1a1a1a !important;
        }
        
        .gjs-frame {
          background: #1a1a1a !important;
          overflow: hidden !important;
          max-height: 100% !important;
        }
        
        /* Main editor container */
        .gjs-editor {
          background: #000000 !important;
          color: #ffffff !important;
          height: 100% !important;
          overflow: hidden !important;
        }
        
        /* Panel backgrounds */
        .gjs-pn-panel {
          background: #000000 !important;
          border: 1px solid #333333 !important;
          color: #ffffff !important;
        }
        
        /* Text colors */
        .gjs-sm-title,
        .gjs-layer-title,
        .gjs-trt-title {
          color: #ffffff !important;
        }
        
        /* Input fields */
        input[type="text"],
        input[type="number"],
        input[type="email"],
        input[type="password"],
        select,
        textarea {
          background: #111111 !important;
          border: 1px solid #333333 !important;
          color: #ffffff !important;
        }
        
        /* Focus states */
        input:focus,
        select:focus,
        textarea:focus {
          border-color: #60a5fa !important;
          box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;
        }
      `}</style>
      {/* Header */}
      <div className="bg-black border-b border-gray-800 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-white">ShopiAura Theme Editor</h1>
            <div className="flex items-center gap-1 bg-gray-900 p-1 rounded-lg">
              <button
                onClick={() => editor?.setDevice('Desktop')}
                className="px-3 py-1.5 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-800 hover:text-white transition-all duration-200 flex items-center gap-2"
              >
                <FiMonitor size={14} />
                Desktop
              </button>
              <button
                onClick={() => editor?.setDevice('Tablet')}
                className="px-3 py-1.5 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-800 hover:text-white transition-all duration-200 flex items-center gap-2"
              >
                <FiTablet size={14} />
                Tablet
              </button>
              <button
                onClick={() => editor?.setDevice('Mobile')}
                className="px-3 py-1.5 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-800 hover:text-white transition-all duration-200 flex items-center gap-2"
              >
                <FiSmartphone size={14} />
                Mobile
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleExportHTML}
              disabled={isExporting}
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Exporting...
                </>
              ) : (
                <>
                  <FiFileText size={16} />
                  Export HTML
                </>
              )}
            </button>
            <button
              onClick={handleExportLiquid}
              disabled={isExporting}
              className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Exporting...
                </>
              ) : (
                <>
                  <FiShoppingBag size={16} />
                  Export Shopify Theme
                </>
              )}
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="px-4 py-2 bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Exporting...
                </>
              ) : (
                <>
                  <FiArchive size={16} />
                  Export to ZIP
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Page Tabs */}
      <div className="bg-gray-900 border-b border-gray-700 px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {pages.map((page) => {
              const currentPage = pages.find(p => p.id === currentPageId);
              const headerFooterStatus = currentPage ? detectHeaderFooter(currentPage.content) : { hasHeader: false, hasFooter: false, headerCount: 0, footerCount: 0 };
              
              return (
                <div key={page.id} className="flex items-center gap-1">
                  <button
                    onClick={() => switchToPage(page.id)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 flex items-center gap-2 ${
                      page.id === currentPageId
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    {page.type && (() => {
                      const pageType = shopifyPageTypes.find(t => t.id === page.type);
                      return pageType ? <pageType.icon size={16} className="text-blue-300" /> : null;
                    })()}
                    {page.name}
                  </button>
                  {pages.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePage(page.id);
                      }}
                      className="ml-1 text-gray-400 hover:text-red-400 transition-colors p-0.5 rounded hover:bg-gray-700"
                      title="Delete page"
                    >
                      ×
                    </button>
                  )}
                </div>
              );
            })}
            <Dialog open={showNewPageModal} onOpenChange={setShowNewPageModal}>
              <DialogTrigger asChild>
                <button className="px-2 py-1.5 text-sm font-medium text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-md transition-all duration-200 flex items-center gap-1">
                  <span className="text-sm">+</span>
                  New Page
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl bg-gray-900 border-gray-700 text-white">
                <DialogHeader>
                  <DialogTitle>Create New Shopify Page</DialogTitle>
                  <DialogDescription>
                    Choose the type of page you want to create for your Shopify theme.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  {/* AI Toggle Switch */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Creation Method
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setUseAIForNewPage(!useAIForNewPage)}
                        className={`relative inline-flex h-6 w-11 items-center transition-colors ${
                          useAIForNewPage ? 'bg-blue-600' : 'bg-gray-600'
                        }`}
                        disabled={isCreatingPage}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform transition-transform ${
                            useAIForNewPage ? 'translate-x-6' : 'translate-x-1'
                          } bg-white`}
                        />
                      </button>
                      <span className="text-sm text-gray-300">
                        {useAIForNewPage ? 'Create with AI' : 'Create Empty'}
                      </span>
                    </div>
                  </div>

                  {/* Page Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Select Page Type
                    </label>
                    <div className="grid grid-cols-1 gap-3 max-h-64 overflow-y-auto">
                      {shopifyPageTypes.map((pageType) => {
                        const existingPage = pages.find(page => page.type === pageType.id);
                        const isDisabled = !!existingPage || isCreatingPage;
                        
                        return (
                          <button
                            key={pageType.id}
                            onClick={() => !isDisabled && setSelectedPageType(pageType.id)}
                            disabled={isDisabled}
                            className={`p-4 rounded-lg border-2 transition-all text-left ${
                              isDisabled
                                ? 'border-gray-700 bg-gray-800/50 opacity-50 cursor-not-allowed'
                                : selectedPageType === pageType.id
                                ? 'border-blue-500 bg-blue-900/20'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-800'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <pageType.icon size={24} className={isDisabled ? "text-gray-500" : "text-blue-400"} />
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className={`font-medium ${isDisabled ? "text-gray-500" : "text-white"}`}>
                                    {pageType.name}
                                  </h3>
                                  {isDisabled && (
                                    <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">
                                      ✓ Created
                                    </span>
                                  )}
                                </div>
                                <p className={`text-sm ${isDisabled ? "text-gray-600" : "text-gray-400"}`}>
                                  {pageType.description}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Page Name (Optional) */}
                  {selectedPageType && (
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Custom Page Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={newPageName}
                        onChange={(e) => setNewPageName(e.target.value)}
                        placeholder="Leave empty to use default name..."
                        disabled={isCreatingPage}
                        className={`w-full px-3 py-2 bg-gray-800 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 ${
                          isCreatingPage ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !isCreatingPage) {
                            createNewPage();
                          } else if (e.key === 'Escape' && !isCreatingPage) {
                            setShowNewPageModal(false);
                            setNewPageName('');
                            setSelectedPageType('');
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
                <DialogFooter>
                  <button
                    onClick={() => {
                      setShowNewPageModal(false);
                      setNewPageName('');
                      setSelectedPageType('');
                    }}
                    disabled={isCreatingPage}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isCreatingPage 
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={createNewPage}
                    disabled={!selectedPageType || isCreatingPage}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                      selectedPageType && !isCreatingPage
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isCreatingPage && (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin"></div>
                    )}
                    {isCreatingPage ? 'Generating with AI...' : 'Create Page'}
                  </button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          {/* Header/Footer Status Indicators - Compact */}
          {(() => {
            const currentPage = pages.find(p => p.id === currentPageId);
            if (!currentPage) return null;
            
            const status = detectHeaderFooter(currentPage.content);
            return (
              <div className="flex items-center gap-3 text-xs">
                <div className={`flex items-center gap-1 px-2 py-1 rounded ${
                  status.hasHeader ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                }`}>
                  <span>{status.hasHeader ? '✓' : '✗'}</span>
                  Header {status.headerCount > 1 && `(${status.headerCount})`}
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded ${
                  status.hasFooter ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                }`}>
                  <span>{status.hasFooter ? '✓' : '✗'}</span>
                  Footer {status.footerCount > 1 && `(${status.footerCount})`}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      <div className="flex h-[calc(100vh-120px)]">
        {/* Left Sidebar - Components */}
        <div className="w-64 bg-black border-r border-gray-800 shadow-sm">
          <div className="p-4 border-b border-gray-800">
            <h2 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <FiBox size={16} />
              Components
            </h2>
            <p className="text-xs text-gray-400">Drag components to canvas</p>
          </div>
          <div className="p-4 panel__left"></div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col editor-row">
          {/* AI Redesign Panel */}
          {selectedComponent && (
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700 p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                    <FiZap className="text-blue-400" size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">AI Redesign Assistant</h3>
                    <p className="text-xs text-gray-400">Transform this component with AI</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={redesignPrompt}
                      onChange={(e) => setRedesignPrompt(e.target.value)}
                      placeholder="Describe how you want to redesign this component... (e.g., 'Make it more modern with rounded corners')"
                      className="flex-1 px-4 py-2.5 bg-gray-900 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm placeholder-gray-400"
                    />
                    <button
                      onClick={handleRedesign}
                      disabled={isRedesigning || !redesignPrompt.trim()}
                      className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-sm shadow-sm flex items-center gap-2"
                    >
                      {isRedesigning ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Redesigning...
                        </>
                      ) : (
                        <>
                          <FiStar size={16} />
                          Redesign
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* GrapesJS Editor */}
          <div className="flex-1 relative editor-canvas bg-black">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black"></div>
            <div ref={editorRef} className="h-full relative z-10 overflow-hidden" />
          </div>
        </div>

        {/* Right Sidebar - Properties */}
        <div className="w-80 bg-black border-l border-gray-800 shadow-sm panel__right">
          <div className="p-4 border-b border-gray-800">
            <h2 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <FiSettings size={16} />
              Properties
            </h2>
            <p className="text-xs text-gray-400">Customize selected element</p>
          </div>
          <div className="p-4 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <FiLayers size={14} />
                Layers
                <span className="text-xs text-gray-400 font-normal">(Element hierarchy)</span>
              </h3>
              <div className="layers-container"></div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <FiEdit3 size={14} />
                Styles
                <span className="text-xs text-gray-400 font-normal">(Visual properties)</span>
              </h3>
              <div className="styles-container"></div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <FiSettings size={14} />
                Settings
                <span className="text-xs text-gray-400 font-normal">(Component options)</span>
              </h3>
              <div className="traits-container"></div>
            </div>
          </div>
        </div>
      </div>


      {/* Icon Selector Modal */}
      <IconSelector
        isOpen={showIconSelector}
        onIconSelect={handleIconSelect}
        onClose={handleIconSelectorClose}
      />
    </div>
  );
}

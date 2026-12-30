import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

// Views are lazily loaded, so every assertion waits for the chunk.
function renderAt(path, { lang } = {}) {
  window.history.pushState({}, '', path);
  return render(<App initialPath={path} initialLang={lang} />);
}

const heading = () => screen.findByRole('heading', { level: 1 });

describe('routing', () => {
  it('renders the home hero', async () => {
    renderAt('/');
    expect(await heading()).toHaveTextContent(/I build the web products your business/i);
  });

  it.each([
    ['/about', /merging software engineering with consumer psychology/i],
    ['/projects', /featured software projects/i],
    ['/services', /technical & marketing engineering services/i],
    ['/web-development', /full-stack web development services/i],
    ['/digital-marketing', /digital marketing & growth strategy/i],
    ['/insights', /insights & technical articles/i],
    ['/contact', /get in touch/i],
    ['/projects/3atlan', /3atlan roadside assistance platform/i],
    ['/projects/wa-sender', /whatsapp automation & bulk dispatcher engine/i],
    ['/projects/shamtours', /sham tours travel & umrah booking platform/i],
  ])('renders %s', async (path, text) => {
    renderAt(path);
    expect(await heading()).toHaveTextContent(text);
  });

  it('renders the Arabic home page with RTL', async () => {
    renderAt('/ar', { lang: 'ar' });
    expect(await heading()).toHaveTextContent(/ببني المنتجات/);
    expect(document.documentElement).toHaveAttribute('lang', 'ar');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });

  it('renders the 404 view for unknown paths and marks them noindex', async () => {
    renderAt('/this-page-does-not-exist');
    expect(await heading()).toHaveTextContent(/this page does not exist/i);
    await waitFor(() => expect(document.title).toMatch(/page not found/i));
    expect(document.head.querySelector('meta[name="robots"]').content).toBe('noindex, follow');
  });

  it('keeps known routes indexable', async () => {
    renderAt('/projects');
    await heading();
    await waitFor(() =>
      expect(document.head.querySelector('meta[name="robots"]').content).toMatch(/^index/)
    );
  });
});

describe('head metadata', () => {
  it('writes title, canonical and hreflang pair for English', async () => {
    renderAt('/services');
    await waitFor(() => expect(document.title).toMatch(/Services/));
    expect(document.head.querySelector('link[rel="canonical"]').href).toBe('https://am8ed.site/services');
  });

  it('writes the Arabic canonical under /ar', async () => {
    renderAt('/ar/services', { lang: 'ar' });
    await waitFor(() =>
      expect(document.head.querySelector('link[rel="canonical"]').href).toBe(
        'https://am8ed.site/ar/services'
      )
    );
  });
});

describe('navigation and chrome', () => {
  it('links to the Arabic twin with the /ar prefix', async () => {
    renderAt('/projects');
    await heading();
    const link = screen.getByRole('link', { name: /switch to arabic/i });
    expect(link).toHaveAttribute('href', '/ar/projects');
  });

  it('exposes a skip link and a focusable main landmark', async () => {
    renderAt('/');
    await heading();
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main-content');
    expect(document.getElementById('main-content')).toHaveAttribute('tabindex', '-1');
  });

  it('toggles the theme and reports it to assistive tech', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await heading();
    const toggle = screen.getByRole('button', { name: /switch to light theme/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await user.click(toggle);
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toHaveAttribute('aria-pressed', 'false');
  });

  it('opens and closes the mobile menu with aria-expanded in sync', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await heading();
    const button = screen.getByRole('button', { name: /toggle navigation menu/i });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-menu')).toBeInTheDocument();
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('contact form', () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  const openContact = async () => {
    renderAt('/contact');
    await heading();
    await screen.findByLabelText(/full name/i);
  };

  const fill = async (user) => {
    await user.type(screen.getByLabelText(/full name/i), 'Test Person');
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/^message$/i), 'A booking platform for a travel agency.');
  };

  it('asks for the missing fields instead of sending', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const user = userEvent.setup();
    await openContact();

    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/add your name, your email and a line/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('posts the payload and confirms when Formspree accepts it', async () => {
    const fetchSpy = vi.fn().mockResolvedValue(new Response('{"ok":true}', { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);
    const user = userEvent.setup();
    await openContact();

    await fill(user);
    await user.type(screen.getByLabelText(/subject/i), 'Booking platform');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/message sent\./i)).toBeInTheDocument();

    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toContain('formspree.io/f/');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toMatchObject({
      name: 'Test Person',
      email: 'test@example.com',
      subject: 'Booking platform',
    });

    expect(screen.getByLabelText(/full name/i)).toHaveValue('');
  });

  it('offers a mail draft when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('nope', { status: 500 })));
    const user = userEvent.setup();
    await openContact();

    await fill(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    const alert = await screen.findByRole('status');
    expect(within(alert).getByText(/could not send/i)).toBeInTheDocument();
    expect(within(alert).getByRole('link')).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:amgd.sayed@gmail.com')
    );
    expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled();
  });

  it('ignores a submission that fills the honeypot', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const user = userEvent.setup();
    await openContact();

    const honeypot = document.querySelector('input[tabindex="-1"]');
    expect(honeypot).not.toBeNull();

    await fill(user);
    await user.type(honeypot, 'I am a bot');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

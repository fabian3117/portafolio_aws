// @mui
import Button from '@mui/material/Button';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// @project
import branding from '@/branding.json';
import { MegaMenuType } from '@/enum';
import { ADMIN_PATH, BUY_NOW_URL, DOCS_URL, PAGE_PATH, PRIVIEW_PATH } from '@/path';
import { Themes } from '@/config';

const linkProps = { target: '_blank', rel: 'noopener noreferrer' };

/***************************  MEGAMENU 4 - FOOTER  ***************************/

function FooterData() {
  const text_footer="Explora mi experiencia en distintas areas.";
  const text_footer_chip="Recomiendo ver Design system.";

  return (
    <Stack direction={{ sm: 'row' }} sx={{ gap: 1.5, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
      <Stack sx={{ gap: 1 }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
          <Typography variant="h5">{text_footer}</Typography>
          <Chip
            label="Skils"
            size="small"
            slotProps={{ label: { sx: { pl: 1.25, pr: 1.5, py: 0.5, typography: 'caption', my: 0.2 } } }}
            sx={{ bgcolor: 'background.default', display: { xs: 'none', sm: 'inline-flex' } }}
            icon={
              <CardMedia
                component="img"
                image="/assets/images/shared/celebration.svg"
                sx={{ width: 16, height: 16, pl: 0.5 }}
                alt="celebration"
                loading="lazy"
              />
            }
          />
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>Recomiendo revisar mi experiencia en sistemas de facturacion incluyendo cobro hasta presentacion oficial con ente gubernamental ARCA.
        </Typography>
      </Stack>
      <Button
        variant="contained"
        sx={{ display: { xs: 'none', sm: 'inline-flex' }, minWidth: 100, px: { xs: 2 }, py: 1.25 }}
        href={BUY_NOW_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Contacto
      </Button>
    </Stack>
  );
}

/***************************  NAVBAR - MEGAMENU LANDINGS  ***************************/

export const landingMegamenu = {
  id: 'ssflandings',
  title: 'ssLandings',
  megaMenu: {
    type: MegaMenuType.MEGAMENU4,
    popperOffsetX: 195,
    toggleBtn: { children: 'Experiencia' },
    menuItems: [
      {
        title: 'Back End',
        theme: Themes.THEME_CRM,
        image: '/assets/images/mega-menu/crm-light.svg',
        status: 'Pro'
      },
      {
        title: 'Front End',
        theme: Themes.THEME_AI,
        image: '/assets/images/mega-menu/ai-light.svg',
        status: 'Pro'
      },
      {
        title: 'Cloud',
        theme: Themes.THEME_CRYPTO,
        image: '/assets/images/mega-menu/crypto-light.svg',
        status: 'Pro'
      },
      {
        title: 'Design Systems',
        theme: Themes.THEME_HOSTING,
        image: '/assets/images/mega-menu/hosting-light.svg',
        status: 'Pro'
      },
      // {
      //   title: 'PMS',
      //   theme: Themes.THEME_PMS,
      //   image: '/assets/images/mega-menu/pms-light.svg',
      //   status: 'Pro'
      // },
      // {
      //   title: 'HRM',
      //   theme: Themes.THEME_HRM,
      //   image: '/assets/images/mega-menu/hrm-light.svg',
      //   status: 'Pro'
      // },
      // {
      //   title: 'Plugin',
      //   theme: Themes.THEME_PLUGIN,
      //   image: '/assets/images/mega-menu/plugin-light.svg',
      //   status: 'Pro'
      // },
      // {
      //   title: 'LMS',
      //   theme: Themes.THEME_LMS,
      //   image: '/assets/images/mega-menu/lms-light.svg',
      //   status: 'Pro'
      // }
    ],
    footerData: FooterData()
  }
};

/***************************  MEGAMENU 5 - BANNER  ***************************/

function BannerData() {
  return (
    <Stack sx={{ alignItems: 'flex-start', gap: 3, height: 1, justifyContent: 'center' }}>
      <Stack sx={{ gap: 1 }}>
        <Stack sx={{ alignItems: 'flex-start', gap: 1.5 }}>
          <Chip
            label={`Federico Gonzalez`}
            icon={
              <CardMedia
                component="img"
                image="/assets/images/shared/celebration.svg"
                sx={{ width: 16, height: 16 }}
                alt="celebration"
                loading="lazy"
              />
            }
            size="small"
            slotProps={{ label: { sx: { px: 1.5, py: 0.5, typography: 'subtitle2' } } }}
            sx={{ bgcolor: 'background.default', '& .MuiChip-icon': { ml: 1.25 } }}
          />
          <Typography variant="h5">Contactame para conocerme mas

          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Espero te haya gustado este recorrido
        </Typography>
      </Stack>
      <Button  variant="contained" sx={{ minWidth: 92, px: { xs: 2 }, py: 1.25 }}>
        PERSONA SALUDANDO
      </Button>
    </Stack>
  );
}

/***************************  NAVBAR - MEGAMENU PAGES  ***************************/

export const pagesMegamenu = {
  id: 'pagesd',
  title: 'Pssages',
  megaMenu: {
    type: MegaMenuType.MEGAMENU5,
    toggleBtn: { children: 'Contacto' },
    popperWidth: 860,
    menuItems: [
      {
        title: 'General',
        itemsList: [
          { title: 'Linkedin', link: { href: 'https://linkedin.com/in/fabian3117', ...linkProps } },
          { title: 'CV', status: 'Pro' },
          // { title: 'Privacy Policy', link: { href: PAGE_PATH.privacyPolicyPage, ...linkProps } },
          // { title: 'Contact Us', status: 'Pro' },
          // { title: 'FAQs', status: 'Pro' },
          // { title: 'Pricing', status: 'Pro' }
        ]
      },
      // {
      //   title: 'Maintenance',
      //   itemsList: [
      //     { title: 'Coming Soon', status: 'Pro' },
      //     { title: 'Error 404', link: { href: PRIVIEW_PATH.error404, ...linkProps } },
      //     { title: 'Error 500', link: { href: PRIVIEW_PATH.error500, ...linkProps } },
      //     { title: 'Under Maintenance', status: 'Pro' }
      //   ]
      // },
      // {
      //   title: 'External',
      //   itemsList: [
      //     { title: 'Blog', link: { href: 'https://blog.saasable.io/', ...linkProps } },
      //     { title: 'Documentation', link: { href: DOCS_URL, ...linkProps } },
      //     { title: 'Support', link: { href: branding.company.socialLink.support, ...linkProps } },
      //     {
      //       title: 'Discord',
      //       link: { href: branding.company.socialLink.discord, ...linkProps }
      //     },
      //     { title: 'Terms & Conditions', link: { href: 'https://mui.com/store/terms/', ...linkProps } }
      //   ]
      // }
    ],
    bannerData: <BannerData />
  }
};

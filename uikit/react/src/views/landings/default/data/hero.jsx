// @mui
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { SECTION_PATH } from '@/path';

export const hero = {
  chip: {
    label: (
      <>
        {/*<Typography variant="caption" sx={{ color: 'text.secondary' }}>*/}
        {/*  One Kit, Endless*/}
        {/*</Typography>*/}
        {/*<Chip*/}
        {/*  label={*/}
        {/*    <Typography variant="caption" sx={{ color: 'primary.main' }}>*/}
        {/*      Possibilities*/}
        {/*    </Typography>*/}
        {/*  }*/}
        {/*  sx={{ height: 24, bgcolor: 'primary.lighter', mr: -1, ml: 0.75, '& .MuiChip-label': { px: 1.25 } }}*/}
        {/*  icon={*/}
        {/*    <CardMedia*/}
        {/*      component="img"*/}
        {/*      image="/assets/images/shared/celebration.svg"*/}
        {/*      sx={{ width: 16, height: 16 }}*/}
        {/*      alt="celebration"*/}
        {/*      loading="lazy"*/}
        {/*    />*/}
        {/*  }*/}
        {/*/>*/}
      </>
    )
  },
  headLine: 'Gonzalez Federico',
  captionLine: 'Developer',
  primaryBtn: { children: 'Ver roadmap', href: SECTION_PATH },
  // videoSrc: 'https://d2elhhoq00m1pj.cloudfront.net/saasable-intro.mp4',
  // videoThumbnail: '/assets/videos/thumbnails/intro-thumbnail.png',
  listData: [
    { image: '/assets/images/shared/react.svg', title: 'React' },
    { image: '/assets/images/shared/java.svg', title: 'Java' },
    { image: '/assets/images/shared/kafka.svg', title: 'Kafka' },
    { image: '/assets/images/shared/ec2.svg', title: 'EC2' },
    { image: '/assets/images/shared/javascript.svg', title: 'AWS | GCloud | Azure' },
    { image: '/assets/images/shared/python.svg', title: 'Python' },
    // { image: '/assets/images/shared/figma.svg', title: 'Figma' }
  ]
};

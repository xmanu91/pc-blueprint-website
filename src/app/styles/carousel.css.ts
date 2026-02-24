import { css } from "../../../styled-system/css";

export const carouselStyles = {
  viewport: css({
    overflow: 'hidden',
    boxSizing: 'border-box',
    width: '100%',
    height: 'calc(var(--slide-height) + 60px)',
    
    '2xl': {
      display: 'flex',
      justifyContent: 'center',
    }
  }),
  container: css({
    display: 'flex',
    boxSizing: 'border-box',
    backfaceVisibility: 'hidden',
    touchAction: 'pan-y',
    marginLeft: 'calc(var(--slide-spacing) * -1)', 
    marginTop: '21px',
  }),
  slide: css({
    boxSizing: 'border-box',
    flex: '0 0 var(--slide-size)', // Un slide par vue
    paddingLeft: "var(--slide-spacing)",
  }),
  
  // .embla
  root: css({
    width: '100%',
    boxSizing: 'border-box',
    margin: 'auto',
    '--slide-height': '363px',
    '--slide-spacing': '50px',
    '--slide-size': '384px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '50px'
  }),


  // .embla__buttons
  buttons: css({
    display: 'flex',
    gap: '28px'
  }),

  // .embla__button
  button: css({
    WebkitAppearance: 'none',
    appearance: 'none',
    touchAction: 'manipulation',
    cursor: 'pointer',
    backgroundColor: '#DCDCDC3D',
    width: '32px',
    height: '32px',
    zIndex: 1,
    borderRadius: '50%',
    color: '#1E1E1E',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    _disabled: {
      color: '#fafafa3d',
    },
  }),

  buttonSvg: css({
    width: '35%',
    height: '35%',
  }),

  // .embla__dots
  dots: css({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '8px',
  }),

  // .embla__dot
  dot: css({
    touchAction: 'manipulation',
    textDecoration: 'none',
    cursor: 'pointer',
    border: 0,
    padding: 0,
    margin: 0,
    width: "14.5px",
    height: "14.5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: '50%',
    position: "relative",
    // Pseudo-elements :before et :after
    _before: {
      width: "5px",
      height: "5px",
      borderColor: "#E6E6E6",
      borderRadius: '50%',
      position: "absolute",
      display: "flex",
      alignItems: "center",
      content: '""',
      border: "0.2rem solid #E6E6E6",
    },
    _after: {
      transition: "width 0.3s ease, border-radius 0.3s ease",
      width: "5px",
      height: "5px",
      borderColor: "#1E1E1E",
      borderRadius: '50%',
      position: "absolute",
      display: "flex",
      alignItems: "center",
      content: '""',
      border: "0.2rem solid #1E1E1E",
      opacity: 0,
    },
    // .embla__dot--selected
    '&[data-selected="true"]::after': {
      opacity: 1,
      width: "14.5px",
      borderRadius: "50px"
    },
  }),
}
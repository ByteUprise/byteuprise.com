import React from 'react';
import Image from 'next/image';

const Future: React.FC = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shaping the Future of Business</h1>
      <div style={styles.mainStory}>
        <Image 
          src="/images/glass_man.png" 
          alt="Main Story" 
          width={600} 
          height={400} 
          style={styles.mainImage} 
        />
        <div style={styles.mainStoryContent}>
          <h2 style={styles.storyTitle}>Stories</h2>
          <h3 style={styles.mainHeading}>Empowering Businesses with ByteUprise Innovation</h3>
          <p style={styles.description}>
            Welcome to ByteUprise, your ultimate destination for innovative tech education. At ByteUprise, wer dedicated to reshaping the learning experience by seamlessly integrating cutting-edge e-learning with practical internships, creating a dynamic environment.
          </p>
          <a href="#" style={styles.readMore}>Read more →</a>
        </div>
      </div>
      <div style={styles.otherStories}>
        {storyData.map((story, index) => (
          <div key={index} style={styles.story}>
            <div style={styles.imageWrapper}>
              <Image 
                src={story.image} 
                alt={story.title} 
                layout="fill"
                objectFit="cover"
                style={styles.storyImage} 
              />
            </div>
            <div style={styles.storyContent}>
              <h2 style={styles.storyTitle}>Stories</h2>
              <h3 style={styles.storyHeading}>{story.title}</h3>
              <p style={styles.description}>{story.description}</p>
              <a href="#" style={styles.readMore}>Read more →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const storyData = [
  {
    image: '/images/hand_man.png',
    title: 'How Did ByteUprise Start?',
    description: 'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
  {
    image: '/images/ArtStation - Explore.png',
    title: 'Our Industry Focus',
    description: 'Companies are investing in strategic skills training and workforce initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
  {
    image: '/images/instagram.png',
    title: 'Our Services',
    description: 'Companies are investing in strategic initiatives to find, attract, and train young people for the jobs of tomorrow.',
  },
];

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '2100px',
    margin: '0 auto',
    padding: '40px',
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: '20px',
    border: '1.5px solid #8C52FF',
  },
  title: {
    textAlign: 'center' as const,
    marginBottom: '40px',
    fontSize: '2.5rem',
  },
  mainStory: {
    display: 'flex',
    alignItems: 'center',
    borderRadius: '20px',
    overflow: 'hidden',
    backgroundColor: '#111',
    marginBottom: '40px',
  },
  mainImage: {
    borderRadius: '20px 0 0 20px',
  },
  mainStoryContent: {
    flex: 1,
    padding: '30px',
    backgroundColor: '#000',
    borderLeft: '2px solid #8C52FF',
  },
  storyTitle: {
    color: '#8D8D8D',
    marginBottom: '10px',
    fontFamily: 'Montserrat',
    fontSize: '20px',
  },
  mainHeading: {
    margin: '10px 0',
    fontSize: '40px',
    lineHeight: '48px',
    color: '#FFFFFF',
    fontFamily: 'Neue Montreal',
  },
  description: {
    marginBottom: '20px',
    lineHeight: '1.6',
    fontSize: '20px',
    color: '#FFFFFF',
    fontFamily: 'Roboto',
  },
  readMore: {
    color: '#8C52FF',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '20px',
  },
  otherStories: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
  },
  story: {
    position: 'relative',
    width: '540px',
    height: '562px',
    backgroundColor: '#000',
    borderRadius: '20px',
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'absolute',
    width: '540px',
    height: '320px',
    left: '0px',
    top: '0px',
    borderRadius: '20px',
    overflow: 'hidden',
  },
  storyImage: {
    objectFit: 'cover',
  },
  storyContent: {
    position: 'absolute',
    width: '489px',
    height: '284px',
    left: '51px',
    top: '278px',
    backgroundColor: '#000',
    borderLeft: '2px solid #8C52FF',
    padding: '23px 22px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  storyHeading: {
    fontFamily: 'Neue Montreal',
    fontSize: '32px',
    lineHeight: '48px',
    color: '#FFFFFF',
    margin: '10px 0',
  },
};

export default Future;
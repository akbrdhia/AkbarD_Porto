import { ImageShimmer } from '../../components/ImageShimmer';
import { useImageLoading } from '../../components/useImageLoading';

const ProjectMedia = ({
  project,
  className = '',
  imgClassName = '',
  imgStyle,
  loading = 'lazy',
  sizes,
}) => {
  const { loaded, failed, onLoad, onError } = useImageLoading(project.preview);

  if (!project.preview || failed) return null;

  const overlayLabel = project.nda ? 'NDA' : project.unavailable ? 'unavailable' : null;

  return (
    <div className={`relative overflow-hidden bg-[#0b0b0b] ${className}`}>
      <ImageShimmer loaded={loaded} />
      <img
        src={project.preview}
        alt={
          project.nda
            ? `${project.name} preview under NDA`
            : project.unavailable
              ? `${project.name} preview unavailable`
              : project.fullName
        }
        loading={loading}
        decoding="async"
        sizes={sizes}
        style={imgStyle}
        onLoad={onLoad}
        onError={onError}
        className={`block w-full object-cover ${
          loaded ? 'animate-image-in motion-reduce:animate-none' : 'opacity-0'
        } ${imgClassName}`}
      />
      {overlayLabel && (
        <div
          aria-label={project.nda ? 'Preview blurred under NDA' : 'Preview unavailable'}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/50 text-center select-none md:gap-1.5"
        >
          <span
            className={
              project.nda
                ? 'text-[clamp(2rem,8vw,6rem)] font-black uppercase leading-none tracking-[0.08em] text-white'
                : 'text-[clamp(1.25rem,4.5vw,3.5rem)] font-black lowercase leading-none tracking-[-0.045em] text-white'
            }
          >
            {overlayLabel}
          </span>
          {project.nda && (
            <span className="text-[8px] font-bold uppercase tracking-[0.32em] text-white/70 md:text-[10px]">
              preview under nda
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectMedia;

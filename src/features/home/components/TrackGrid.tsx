import {useState, type CSSProperties} from 'react';
import {useInView} from '../hooks/useInView';
import {useModal} from '../../../shared/hooks/useModal';
import {ArrowIcon} from '../../../shared/components/PixelIcon';
import {PhotoPlaceholder} from './PhotoPlaceholder';
import {TRACKS} from '../data/tracks';
import {TrackDialog} from './dialogs/TrackDialog';
import {HomeHeading} from './HomeHeading';

// Six tall cards in a row; the hovered (or focused) one grows, the rest give way.
export function TrackGrid({bootcampHref}: {bootcampHref?: string}) {
    const modal = useModal();
    // Once the rail comes into view the cards rise in one after another, rightmost first (sections.css).
    const [railRef, inView] = useInView<HTMLDivElement>(.2);
    // The last hovered (or focused) card stays open until another card is hovered.
    const [active, setActive] = useState(-1);
    const railClass = ['track-rail', inView && 'is-in', active >= 0 && 'has-active'].filter(Boolean).join(' ');
    return (
        <section className="section tracks-section" id="tracks" aria-labelledby="tracks-title">
            <div className="tracks-track">
                <div className="tracks-stage">
                    <HomeHeading eyebrow="BOOTCAMP" id="tracks-title" title="부트캠프" description="관심 있는 분야를 골라 한 학기 동안 기초부터 함께 배워요. 카드를 눌러 트랙별 내용을 확인해 보세요." />
                    <div ref={railRef} className={railClass} data-typewriter-skip="">
                        {TRACKS.map((track, index) => {
                            return (
                                <button
                                    key={track.name}
                                    className={index === active ? 'track-card is-active' : 'track-card'}
                                    // Entrance order: the rightmost box comes in first (--i).
                                    style={{'--track-color': track.color, '--i': TRACKS.length - 1 - index} as CSSProperties}
                                    onMouseEnter={() => setActive(index)}
                                    onFocus={() => setActive(index)}
                                    onClick={() => modal.open(<TrackDialog track={track} bootcampHref={bootcampHref} />)}
                                    aria-label={`${track.name} — ${track.tagline}`}
                                >
                                    {track.image ? (
                                        <img
                                            className="track-image"
                                            src={track.image}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            style={track.imagePosition ? {objectPosition: track.imagePosition} : undefined}
                                        />
                                    ) : (
                                        <PhotoPlaceholder label={`${track.name} 수업`} />
                                    )}
                                    <span className="track-spine mono" aria-hidden="true">{track.name}</span>
                                    <span className="track-detail" aria-hidden="true">
                                        <span className="mono track-class">{track.days}</span>
                                        <span className="track-name">{track.name}</span>
                                        <span className="track-tagline">{track.tagline}</span>
                                        <span className="track-summary">기초 개념부터 작은 프로젝트까지 동료들과 함께 배웁니다.</span>
                                        <span className="track-more">자세히 보기 <ArrowIcon /></span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

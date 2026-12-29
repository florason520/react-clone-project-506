import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { aiCards } from "../../data/aiCards";
import SectionTitle from "../common/SectionTitle";
import AiCard from "./AiCard";
import ArrowButton from "../common/ArrowButton";

const background =
  "bg-[url(/assets/images/bg_ai_digest.png),linear-gradient(180deg,#e9f0fe_0%,rgb(242_246_255/0.6)_123.06%)] bg-[position:calc(50%+290px)_0,0_0] bg-no-repeat";

const loopCards = aiCards.concat(aiCards);

const bulletClass = "h-2 rounded-full";
const bulletOff = "w-2 bg-[#8e8e8e]";
const bulletOn = "w-4 bg-on-surface-strong";

function AiDigest() {
  return (
    <section className={`pt-21.75 ${background}`}>
      <div className="mx-auto flex w-content items-center gap-3">
        <SectionTitle>
          AI가 지금 막, <strong>여행기사ㆍ사용자 후기를 요약했어요.</strong>
        </SectionTitle>

        <button
          type="button"
          aria-label="AI 요약 안내"
          className="flex size-5 cursor-pointer items-center justify-center rounded-full border border-on-surface-muted text-xs font-bold text-on-surface-muted"
        >
          i
        </button>
      </div>

      <Swiper
        className="pt-9.25! pb-21.5!"
        modules={[Navigation, Pagination]}
        slidesPerView="auto"
        centeredSlides
        spaceBetween={24}
        loop
        navigation={{ prevEl: ".ai-prev", nextEl: ".ai-next" }}
        pagination={{
          el: ".ai-pagination",
          type: "custom",
          renderCustom: (_swiper, current) =>
            aiCards
              .map(
                (_card, index) =>
                  `<span class="${bulletClass} ${
                    index === (current - 1) % aiCards.length
                      ? bulletOn
                      : bulletOff
                  }"></span>`,
              )
              .join(""),
        }}
      >
        {loopCards.map((card, index) => (
          <SwiperSlide key={index} className="h-94! w-102.5!">
            <AiCard
              id={card.id}
              kind={card.kind}
              title={card.title}
              summary={card.summary}
              image={card.image}
            />
          </SwiperSlide>
        ))}

        <div className="absolute top-56.5 left-1/2 z-5 w-content -translate-x-1/2">
          <ArrowButton
            direction="prev"
            size="lg"
            label="이전 카드"
            className="ai-prev absolute top-0 -left-4.75"
          />
          <ArrowButton
            direction="next"
            size="lg"
            label="다음 카드"
            className="ai-next absolute top-0 -right-4.75"
          />
        </div>

        <div className="ai-pagination absolute bottom-12.5 left-0 z-5 flex w-full justify-center gap-2" />
      </Swiper>
    </section>
  );
}

export default AiDigest;
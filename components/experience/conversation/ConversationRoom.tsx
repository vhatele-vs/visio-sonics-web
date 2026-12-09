import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui";

export default function ConversationRoom() {
  return (
    <section
      id="conversation"
      aria-labelledby="conversation-title"
      className="
        relative
        isolate
        overflow-hidden
        bg-background
      "
    >

      {/* Ambient atmosphere */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--vs-accent)_8%,transparent),transparent_75%)]
        "
      />


      <div
        className="site-container
          relative
          flex
          min-h-[85vh]
          items-center
          py-(--vs-editorial-space)
          "
      >

        <div className="max-w-5xl">

          {/* Eyebrow */}

          <Reveal
            as="span"
            y={24}
            margin="-100px"
            amount={0}
            className="
              block
              text-[11px]
              uppercase
              tracking-[0.55em]
              text-(--vs-accent)
            "
          >
            Begin the Conversation
          </Reveal>


          {/* Divider */}

          <Reveal
            aria-hidden
            scaleX={0}
            delay={0.15}
            amount={0}
            className="
              mt-6
              h-px
              w-24
              origin-left
              bg-white/10
            "
          >
            {null}
          </Reveal>


          {/* Heading */}

          <Reveal
            as="h2"
            id="conversation-title"
            y={24}
            delay={0.1}
            margin="-100px"
            amount={0}
            className="
              mt-12
              max-w-5xl
              text-balance
              text-[clamp(3rem,5vw,6rem)]
              font-light
              leading-[1.02]
              tracking-[-0.045em]
              text-white
            "
          >
            Every extraordinary
            <br />
            home begins with
            <br />
            one conversation.
          </Reveal>


          {/* Supporting copy */}

          <Reveal
            as="p"
            y={24}
            delay={0.2}
            margin="-100px"
            amount={0}
            className="
              mt-10
              max-w-3xl
              text-base
              leading-8
              text-muted
              md:mt-12
              md:text-lg
              md:leading-10
            "
          >
            From the earliest stages of a project, we work alongside the people
            shaping the space—bringing architecture, technology and experience
            together before complexity ever reaches the surface.
          </Reveal>


          {/* Call to Action */}

          <Reveal
            y={24}
            delay={0.3}
            margin="-100px"
            amount={0}
            className="mt-10 flex md:mt-12"
          >
            <Button
              href="/contact"
              size="lg"
            >
              Begin a Conversation
              <span aria-hidden="true"> →</span>
            </Button>
          </Reveal>

        </div>

      </div>

    </section>
  );
}

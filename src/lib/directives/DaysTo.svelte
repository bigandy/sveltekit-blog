<script lang="ts">
    import { onMount } from "svelte";
    import "./lite-yt-embed.css";

    type Props = {
        date: string;
        label?: string;
    };
    let { date }: Props = $props();

    const [year, month, day] = date.split("-");

    let Temporal = undefined;

    // let targetDate = $state();
    // let currentDate = $state();
    let difference = $state();

    // let textContent = $state("");

    const padStartNumber = (number: number) => {
        return `0${number}`.slice(-2);
    };

    const getTemporal = async () => {
        if (window.Temporal) {
            return window.Temporal;
        }

        const { Temporal } = await import(
            // @ts-expect-error
            "https://esm.sh/temporal-polyfill-lite@1.0.2/es2022/temporal-polyfill-lite.mjs"
        );

        return Temporal;
    };

    const niceFormatDuration = (
        duration: number,
        after: string,
        showZero = false,
    ) => {
        return showZero || duration > 0 ? duration + after : "";
    };

    const getDurationTimeString = (duration: any) => {
        return `${niceFormatDuration(duration.years, " years / ")}${niceFormatDuration(duration.months, " months / ")}${niceFormatDuration(duration.days, " days / ")}${niceFormatDuration(duration.hours, " hours  / ")}${niceFormatDuration(duration.minutes, " minutes / ")}${niceFormatDuration(duration.seconds, " seconds", true)}`;
    };

    const getDateTimeString = (date: any) => {
        const useTime = false;
        const time = useTime
            ? ` ${padStartNumber(date.hour)}:${padStartNumber(date.minute)}:${padStartNumber(date.second)}`
            : "";

        return `${date.year}:${padStartNumber(date.month)}:${padStartNumber(date.day)}${time}`;
    };

    let interval: NodeJS.Timeout | null = null;

    const getTheCurrentTime = (dt: any) => {
        // Set now without a timezone, so both now and the targetDate are in the same timezone.
        const now = Temporal.Now.plainDateTimeISO();

        // Work out the time difference between now and the time/date supplied as attributes.
        const diff = dt.since(now, {
            largestUnit: "years",
            smallestUnit: "seconds",
        });

        const isComplete = Temporal.PlainDateTime.compare(dt, now) < 1;

        // Want to change the state when the countdown is complete.
        if (isComplete) {
            // Remove the interval if the countdown is complete. Don't need to keep on counting.
            if (interval) {
                clearInterval(interval);
            }
            // this.#internals.states.delete("counting");
            // this.#internals.states.add("complete");

            // remove the current date as not required.
            // this.$currentDate.remove();
        }

        // currentDate = `Current Date: ${getDateTimeString(now)}`;
        difference = isComplete
            ? "Current Date is after the Target date"
            : getDurationTimeString(diff);
    };

    onMount(async () => {
        Temporal = await getTemporal();

        const dt = Temporal.PlainDateTime.from({
            year: +year,
            month: +month,
            day: +day,
            hour: 0,
            minute: 0,
            second: 0,
        });

        // textContent = `Target Date: ${getDateTimeString(dt)}`;

        // First time, before the interval.
        getTheCurrentTime(dt);

        interval = setInterval(() => getTheCurrentTime(dt), 1_000); // every 1s
    });
</script>

<span>
    {difference}
</span>

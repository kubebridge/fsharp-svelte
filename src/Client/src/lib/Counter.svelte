<script lang="ts">
    let count: number = $state(0);
    const increment = () => {
        count += 1;
    };
</script>

<button class="button client" onclick={increment}>
    count is {count}
</button>

<style>
    button {
        font-variant-numeric: tabular-nums;
    }
</style>
